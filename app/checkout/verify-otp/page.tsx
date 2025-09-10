"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [session, setSession] = useState<any>(null)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes
  const router = useRouter()

  useEffect(() => {
    // Get checkout session from sessionStorage
    const sessionData = sessionStorage.getItem("checkout-session")
    if (!sessionData) {
      router.push("/checkout")
      return
    }

    try {
      const parsedSession = JSON.parse(sessionData)
      setSession(parsedSession)
    } catch (error) {
      router.push("/checkout")
    }
  }, [router])

  useEffect(() => {
    // Countdown timer
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!otp.trim()) {
      setError("Please enter the OTP")
      return
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/checkout/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: session?.id,
          otp: otp.trim(),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Update session and redirect to payment
        sessionStorage.setItem("checkout-session", JSON.stringify(data.session))
        router.push("/checkout/payment")
      } else {
        setError(data.error || "Invalid OTP. Please try again.")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendOTP = async () => {
    if (!session) return

    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/checkout/resend-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: session.id,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setTimeLeft(300) // Reset timer
        setOtp("")
        setError("")
      } else {
        setError(data.error || "Failed to resend OTP")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 py-8 px-4">
          <div className="container mx-auto max-w-2xl">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
              <div className="h-64 bg-muted rounded"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-2xl">
          {/* Back Navigation */}
          <Link
            href="/checkout"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Checkout
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Verify Phone Number</h1>
            <p className="text-muted-foreground">
              We've sent a 6-digit code to <strong>{session.phone}</strong>
            </p>
          </div>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Enter Verification Code</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="otp">6-Digit Code</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "").slice(0, 6)
                      setOtp(value)
                      if (error) setError("")
                    }}
                    className={`text-center text-2xl tracking-widest ${error ? "border-destructive" : ""}`}
                    maxLength={6}
                  />
                  {error && <p className="text-sm text-destructive">{error}</p>}
                </div>

                <div className="text-center space-y-4">
                  <div className="text-sm text-muted-foreground">
                    {timeLeft > 0 ? (
                      <p>Code expires in {formatTime(timeLeft)}</p>
                    ) : (
                      <p className="text-destructive">Code has expired</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isLoading || timeLeft === 0}>
                    {isLoading ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"></div>
                        Verifying...
                      </>
                    ) : (
                      <>
                        Verify & Continue
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>

                  <div className="text-sm text-muted-foreground">
                    Didn't receive the code?{" "}
                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={isLoading || timeLeft > 240} // Allow resend after 1 minute
                      className="text-primary hover:underline disabled:text-muted-foreground disabled:no-underline"
                    >
                      Resend OTP
                    </button>
                  </div>
                </div>
              </form>

              <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  <strong>Demo Mode:</strong> Use code <strong>123456</strong> for testing
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
