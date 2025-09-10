"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, ShoppingCart } from "lucide-react"
import Link from "next/link"

interface NFCCartPageProps {
  params: {
    storename: string
    productid: string
  }
}

interface Product {
  id: number
  name: string
  price: number
  image: string
  storeName: string
  storeSlug: string
}

export default function NFCCartPage({ params }: NFCCartPageProps) {
  const [status, setStatus] = useState<"loading" | "success" | "error" | "already-added">("loading")
  const [product, setProduct] = useState<Product | null>(null)
  const [errorMessage, setErrorMessage] = useState("")
  const router = useRouter()

  useEffect(() => {
    const addProductToCart = async () => {
      try {
        const response = await fetch("/api/cart/add-nfc", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            storename: params.storename,
            productid: params.productid,
          }),
        })

        const data = await response.json()

        if (response.ok) {
          setProduct(data.product)
          setStatus(data.alreadyInCart ? "already-added" : "success")
        } else {
          setStatus("error")
          setErrorMessage(data.error || "Failed to add product to cart")
        }
      } catch (error) {
        setStatus("error")
        setErrorMessage("Network error. Please try again.")
      }
    }

    addProductToCart()
  }, [params.storename, params.productid])

  const handleViewCart = () => {
    router.push("/cart")
  }

  const handleContinueShopping = () => {
    if (product) {
      router.push(`/stores/${product.storeSlug}`)
    } else {
      router.push("/stores")
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-2xl">
          {status === "loading" && (
            <Card className="text-center py-12">
              <CardContent>
                <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Adding to Cart...</h2>
                <p className="text-muted-foreground">Processing your NFC tap</p>
              </CardContent>
            </Card>
          )}

          {status === "success" && product && (
            <Card className="text-center py-12">
              <CardContent>
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-2">Added to Cart!</h2>
                <p className="text-muted-foreground mb-6">Product successfully added via NFC tap</p>

                <div className="bg-muted/30 rounded-lg p-6 mb-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="text-left">
                      <h3 className="font-semibold text-foreground">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.storeName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">Qty: 1</Badge>
                        <span className="text-lg font-bold text-primary">${product.price}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleViewCart} size="lg">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    View Cart
                  </Button>
                  <Button variant="outline" onClick={handleContinueShopping} size="lg">
                    Continue Shopping
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {status === "already-added" && product && (
            <Card className="text-center py-12">
              <CardContent>
                <AlertCircle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-2">Already in Cart</h2>
                <p className="text-muted-foreground mb-6">This product is already in your cart</p>

                <div className="bg-muted/30 rounded-lg p-6 mb-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="text-left">
                      <h3 className="font-semibold text-foreground">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.storeName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">Qty: 1</Badge>
                        <span className="text-lg font-bold text-primary">${product.price}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleViewCart} size="lg">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    View Cart
                  </Button>
                  <Button variant="outline" onClick={handleContinueShopping} size="lg">
                    Continue Shopping
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {status === "error" && (
            <Card className="text-center py-12">
              <CardContent>
                <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-2">Oops! Something went wrong</h2>
                <p className="text-muted-foreground mb-6">{errorMessage}</p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={() => window.location.reload()} size="lg">
                    Try Again
                  </Button>
                  <Link href="/stores">
                    <Button variant="outline" size="lg">
                      Browse Stores
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
