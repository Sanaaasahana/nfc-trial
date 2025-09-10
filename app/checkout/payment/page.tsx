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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, CreditCard, Smartphone, Shield } from "lucide-react"
import Link from "next/link"

export default function PaymentPage() {
  const [session, setSession] = useState<any>(null)
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [cardData, setCardData] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })
  const [upiId, setUpiId] = useState("")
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
      if (!parsedSession.otpVerified) {
        router.push("/checkout/verify-otp")
        return
      }
      setSession(parsedSession)
    } catch (error) {
      router.push("/checkout")
    }
  }, [router])

  const handleCardInputChange = (field: string, value: string) => {
    let formattedValue = value

    if (field === "number") {
      // Format card number with spaces
      formattedValue = value
        .replace(/\D/g, "")
        .replace(/(\d{4})(?=\d)/g, "$1 ")
        .slice(0, 19)
    } else if (field === "expiry") {
      // Format expiry as MM/YY
      formattedValue = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1/$2")
        .slice(0, 5)
    } else if (field === "cvv") {
      // Only numbers, max 4 digits
      formattedValue = value.replace(/\D/g, "").slice(0, 4)
    }

    setCardData((prev) => ({ ...prev, [field]: formattedValue }))
  }

  const validatePayment = () => {
    if (paymentMethod === "card") {
      if (!cardData.number || !cardData.expiry || !cardData.cvv || !cardData.name) {
        setError("Please fill in all card details")
        return false
      }
      if (cardData.number.replace(/\s/g, "").length < 13) {
        setError("Please enter a valid card number")
        return false
      }
    } else if (paymentMethod === "upi") {
      if (!upiId || !upiId.includes("@")) {
        setError("Please enter a valid UPI ID")
        return false
      }
    }
    return true
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePayment()) return

    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/checkout/process-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: session?.id,
          paymentMethod,
          paymentData: paymentMethod === "card" ? cardData : { upiId },
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Clear cart and redirect to success
        sessionStorage.setItem("order-confirmation", JSON.stringify(data.order))
        sessionStorage.removeItem("checkout-session")
        // Clear cart cookie
        document.cookie = "nfc-cart=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
        router.push("/checkout/success")
      } else {
        setError(data.error || "Payment failed. Please try again.")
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
        <div className="container mx-auto max-w-4xl">
          {/* Back Navigation */}
          <Link
            href="/checkout/verify-otp"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Verification
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Payment</h1>
            <p className="text-muted-foreground">Choose your payment method and complete your order</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    Secure Payment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePayment} className="space-y-6">
                    {/* Payment Method Selection */}
                    <div className="space-y-4">
                      <Label>Payment Method</Label>
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                            <CreditCard className="h-4 w-4" />
                            Credit / Debit Card
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-lg">
                          <RadioGroupItem value="upi" id="upi" />
                          <Label htmlFor="upi" className="flex items-center gap-2 cursor-pointer flex-1">
                            <Smartphone className="h-4 w-4" />
                            UPI Payment
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Card Payment Form */}
                    {paymentMethod === "card" && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="cardName">Cardholder Name</Label>
                          <Input
                            id="cardName"
                            type="text"
                            placeholder="John Doe"
                            value={cardData.name}
                            onChange={(e) => handleCardInputChange("name", e.target.value)}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            value={cardData.number}
                            onChange={(e) => handleCardInputChange("number", e.target.value)}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input
                              id="expiry"
                              type="text"
                              placeholder="MM/YY"
                              value={cardData.expiry}
                              onChange={(e) => handleCardInputChange("expiry", e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              type="text"
                              placeholder="123"
                              value={cardData.cvv}
                              onChange={(e) => handleCardInputChange("cvv", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* UPI Payment Form */}
                    {paymentMethod === "upi" && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="upiId">UPI ID</Label>
                          <Input
                            id="upiId"
                            type="text"
                            placeholder="yourname@paytm"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                        <p className="text-destructive text-sm">{error}</p>
                      </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <div className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full mr-2"></div>
                          Processing Payment...
                        </>
                      ) : (
                        <>Pay ${session.total?.toFixed(2)}</>
                      )}
                    </Button>
                  </form>

                  <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground text-center">
                      <strong>Demo Mode:</strong> Use any test card details or UPI ID for testing
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Customer</span>
                      <span className="font-medium">{session.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Phone</span>
                      <span className="font-medium">{session.phone}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${session.subtotal?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span>${session.tax?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t">
                      <span>Total</span>
                      <span className="text-primary">${session.total?.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      <span>Secured by 256-bit SSL encryption</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
