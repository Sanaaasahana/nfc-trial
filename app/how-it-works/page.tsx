import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Smartphone, ShoppingCart, CreditCard, MessageSquare, Zap, Shield, Clock } from "lucide-react"
import Link from "next/link"

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-foreground mb-4">How NFCShop Works</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Shopping has never been easier. Learn how our NFC technology revolutionizes the retail experience.
            </p>
          </div>

          {/* Step by Step Process */}
          <div className="space-y-12 mb-16">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Simple 4-Step Process</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="relative">
                <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Smartphone className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Tap NFC Tag</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Find a product you like and simply tap your NFC-enabled phone on the product's NFC tag. The product
                    will be automatically added to your cart with store information.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="relative">
                <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <ShoppingCart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Review Your Cart</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    View all your selected items in one place. You can remove products you don't want, but quantities
                    are fixed at 1 per tap for simplicity.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="relative">
                <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <CreditCard className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Secure Checkout</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Enter your name and phone number, verify with OTP for security, then pay using your preferred method
                    - credit card, debit card, or UPI.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="relative">
                <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  4
                </div>
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Get Your Receipt</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Receive your digital receipt and order confirmation via SMS. Keep it for your records and warranty
                    purposes.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-foreground mb-8">Why Choose NFCShop?</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Lightning Fast</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    No more scanning barcodes or searching for products. One tap adds items instantly to your cart.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Secure & Safe</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    OTP verification and secure payment processing ensure your transactions are always protected.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Save Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Skip the lines and checkout queues. Complete your purchase in minutes, not hours.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-muted/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Start Shopping?</h3>
            <p className="text-muted-foreground mb-6">
              Experience the future of retail with our NFC-enabled shopping platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/stores">
                <Button size="lg">Browse Stores</Button>
              </Link>
              <Link href="/">
                <Button variant="outline" size="lg">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
