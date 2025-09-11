"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Loader2, Mail } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

interface ApprovalActionsProps {
  storeId: string
  email: string
  onStatusChange?: () => void
}

export function ApprovalActions({ storeId, email, onStatusChange }: ApprovalActionsProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [denyReason, setDenyReason] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  const handleApproval = async (action: "approve" | "deny") => {
    setIsLoading(true)

    try {
      const response = await fetch("/api/admin/approve-store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeId,
          email,
          action,
          reason: action === "deny" ? denyReason : undefined,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: `Store ${action}d successfully`,
          description: data.emailSent
            ? "Email notification sent to the store owner"
            : "Action completed (email sending failed)",
        })

        setIsDialogOpen(false)
        setDenyReason("")
        onStatusChange?.()
      } else {
        toast({
          title: "Error",
          description: data.error || `Failed to ${action} store`,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Network error. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        className="bg-green-600 hover:bg-green-700 text-white"
        onClick={() => handleApproval("approve")}
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <CheckCircle className="h-4 w-4 mr-1" />}
        Approve
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button
            size="sm"
            variant="outline"
            className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 bg-transparent"
            disabled={isLoading}
          >
            <XCircle className="h-4 w-4 mr-1" />
            Deny
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deny Store Registration</DialogTitle>
            <DialogDescription>
              Are you sure you want to deny the registration for <strong>{storeId}</strong>? This action will send a
              notification email to the store owner.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="reason">Reason for denial (optional)</Label>
              <Textarea
                id="reason"
                placeholder="Provide a reason for the denial..."
                value={denyReason}
                onChange={(e) => setDenyReason(e.target.value)}
                className="mt-2"
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Mail className="h-4 w-4" />
              <span>Email will be sent to: {email}</span>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button
              onClick={() => handleApproval("deny")}
              disabled={isLoading}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Denying...
                </>
              ) : (
                "Deny Registration"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
