import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = cookies()
    const cartCookie = cookieStore.get("nfc-cart")
    let cart: any[] = []

    if (cartCookie) {
      try {
        cart = JSON.parse(cartCookie.value)
      } catch (error) {
        // Invalid cart data, return empty cart
        cart = []
      }
    }

    return NextResponse.json({
      success: true,
      cart,
      itemCount: cart.length,
    })
  } catch (error) {
    console.error("Error getting cart:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
