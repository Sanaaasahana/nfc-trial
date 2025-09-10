import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Demo products data
    const products = [
      {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 79.99,
        stock: 15,
        image: "/wireless-headphones.png",
      },
      {
        id: 2,
        name: "Smart Fitness Watch",
        category: "Electronics",
        price: 199.99,
        stock: 8,
        image: "/smartwatch-lifestyle.png",
      },
      {
        id: 3,
        name: "USB-C Charging Cable",
        category: "Accessories",
        price: 19.99,
        stock: 25,
        image: "/usb-cable.png",
      },
      {
        id: 4,
        name: "Portable Power Bank",
        category: "Electronics",
        price: 49.99,
        stock: 12,
        image: "/portable-power-bank.png",
      },
      {
        id: 5,
        name: "Wireless Phone Charger",
        category: "Electronics",
        price: 34.99,
        stock: 6,
        image: "/wireless-charger.png",
      },
      {
        id: 6,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 89.99,
        stock: 0,
        image: "/bluetooth-speaker.png",
      },
      {
        id: 7,
        name: "Phone Case - Clear",
        category: "Accessories",
        price: 24.99,
        stock: 3,
        image: "/colorful-phone-case-display.png",
      },
      {
        id: 8,
        name: "Screen Protector",
        category: "Accessories",
        price: 14.99,
        stock: 20,
        image: "/screen-protector.png",
      },
      {
        id: 9,
        name: "Car Phone Mount",
        category: "Accessories",
        price: 29.99,
        stock: 10,
        image: "/car-phone-mount.jpg",
      },
    ]

    return NextResponse.json({
      success: true,
      products,
    })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
