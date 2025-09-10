import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST(request: NextRequest) {
  try {
    const { itemId } = await request.json()

    if (!itemId) {
      return NextResponse.json({ error: "Item ID is required" }, { status: 400 })
    }

    // Get current cart from cookies
    const cookieStore = cookies()
    const cartCookie = cookieStore.get("nfc-cart")
    let cart: any[] = []

    if (cartCookie) {
      try {
        cart = JSON.parse(cartCookie.value)
      } catch (error) {
        return NextResponse.json({ error: "Invalid cart data" }, { status: 400 })
      }
    }

    // Remove item from cart
    const updatedCart = cart.filter((item) => item.id !== itemId)

    // Save updated cart to cookies
    const response = NextResponse.json({
      success: true,
      message: "Item removed from cart",
      itemCount: updatedCart.length,
    })

    response.cookies.set("nfc-cart", JSON.stringify(updatedCart), {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    console.error("Error removing item from cart:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
