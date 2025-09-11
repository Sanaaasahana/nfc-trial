"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { ApprovalActions } from "@/components/approval-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, Store, AlertTriangle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

// Mock pending stores data - in real app, fetch from database
const initialPendingStores = [
  {
    id: 1,
    storeId: "TECH001",
    email: "tech@store.com",
    status: "pending",
    createdAt: "2024-01-20T10:30:00Z",
  },
  {
    id: 2,
    storeId: "FASHION02",
    email: "fashion@boutique.com",
    status: "pending",
    createdAt: "2024-01-21T14:15:00Z",
  },
]

export default function AdminDashboardPage() {
  const [pendingStores, setPendingStores] = useState(initialPendingStores)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // In a real app, check session server-side
  // const session = await getAdminSession()
  // if (!session?.isAuthenticated) {
  //   redirect("/admin/login")
  // }

  const totalPending = pendingStores.length
  const counts = calcCounts(pendingStores)
  const visible = pendingStores.filter((s) => s.status === "pending")

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // In real app, fetch latest data from API
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleStatusChange = () => {
    // Refresh the pending stores list
    handleRefresh()
  }

  const handleResolved = (resolvedId: number, action: "approve" | "reject") => {
    setPendingStores((prev) =>
      prev.map((store) =>
        store.id === resolvedId ? { ...store, status: action === "approve" ? "approved" : "rejected" } : store
      )
    )
    handleRefresh()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <AdminSidebar />

      <div className="lg:ml-64">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
              <p className="text-slate-600">Manage store registrations and user approvals</p>
            </div>
            <Button onClick={handleRefresh} disabled={isRefreshing} variant="outline" size="sm">
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-0 shadow-sm bg-gradient-to-br from-orange-50 to-red-50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">Pending Approvals</CardTitle>
                <Clock className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{totalPending}</div>
                <p className="text-xs text-slate-500 mt-1">Awaiting review</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-gradient-to-br from-green-50 to-emerald-50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">Active Stores</CardTitle>
                <Store className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">1</div>
                <p className="text-xs text-slate-500 mt-1">Approved and active</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-50 to-cyan-50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">Total Users</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{totalPending + 1}</div>
                <p className="text-xs text-slate-500 mt-1">All registered stores</p>
              </CardContent>
            </Card>
          </div>

          {/* Pending Approvals */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Pending Store Approvals
              </CardTitle>
              <CardDescription>Review and approve new store registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {visible.map((store) => (
                  <div
                    key={store.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all duration-200"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-slate-900">{store.storeId}</h3>
                        <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                          Pending
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-600 mb-1">{store.email}</div>
                      <div className="text-xs text-slate-500">
                        Submitted: {new Date(store.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <ApprovalActions
                      storeId={store.storeId}
                      email={store.email}
                      onStatusChange={handleStatusChange}
                      onResolved={(resolvedId) => handleResolved(resolvedId, "approve")}
                    />
                  </div>
                ))}

                {visible.length === 0 && (
                  <div className="text-center py-12">
                    <AlertTriangle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">All caught up!</h3>
                    <p className="text-slate-500">No pending store approvals at the moment.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
