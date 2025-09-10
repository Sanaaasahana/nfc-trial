"use client"

import { useState, useEffect } from "react"

interface CartItem {
  id: number
  productId: number
  name: string
  price: number
  quantity: number
  image: string
  storeName: string
  storeSlug: string
  addedAt: string
}

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load cart from API on mount
  useEffect(() => {
    const loadCart = async () => {
      try {
        const response = await fetch("/api/cart/get")
        const data = await response.json()
        if (data.success) {
          setCart(data.cart)
        }
      } catch (error) {
        console.error("Error loading cart:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadCart()
  }, [])

  const removeItem = async (itemId: number) => {
    try {
      const response = await fetch("/api/cart/remove", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ itemId }),
      })

      const data = await response.json()
      if (data.success) {
        setCart((prevCart) => prevCart.filter((item) => item.id !== itemId))
      }
    } catch (error) {
      console.error("Error removing item:", error)
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartItemCount = () => {
    return cart.length
  }

  return {
    cart,
    isLoading,
    removeItem,
    getCartTotal,
    getCartItemCount,
  }
}
