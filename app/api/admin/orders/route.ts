import { type NextRequest, NextResponse } from "next/server"
import { authService } from "@/lib/auth-service"

export async function GET(request: NextRequest) {
  try {
    const auth = await authService.authenticateRequest(request)

    if (!auth.authenticated) {
      return NextResponse.json({ error: auth.error || "Unauthorized" }, { status: 401 })
    }

    // Demo orders data
    const orders = [
      {
        id: "ORD001",
        customerName: "John Doe",
        customerPhone: "+1 (555) 123-4567",
        total: 299.99,
        status: "Confirmed",
        paymentMethod: "card",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        items: [
          { name: "Wireless Headphones", quantity: 1, price: 79.99 },
          { name: "Phone Case", quantity: 2, price: 24.99 },
          { name: "Screen Protector", quantity: 1, price: 14.99 },
        ],
      },
      {
        id: "ORD002",
        customerName: "Jane Smith",
        customerPhone: "+1 (555) 987-6543",
        total: 149.5,
        status: "Processing",
        paymentMethod: "upi",
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        items: [{ name: "Smart Watch", quantity: 1, price: 199.99 }],
      },
      {
        id: "ORD003",
        customerName: "Mike Johnson",
        customerPhone: "+1 (555) 456-7890",
        total: 89.99,
        status: "Completed",
        paymentMethod: "card",
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        items: [
          { name: "Bluetooth Speaker", quantity: 1, price: 89.99 },
          { name: "USB Cable", quantity: 1, price: 19.99 },
        ],
      },
      {
        id: "ORD004",
        customerName: "Sarah Wilson",
        customerPhone: "+1 (555) 321-0987",
        total: 45.98,
        status: "Confirmed",
        paymentMethod: "upi",
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        items: [
          { name: "Phone Case", quantity: 1, price: 24.99 },
          { name: "USB Cable", quantity: 1, price: 19.99 },
        ],
      },
    ]

    return NextResponse.json({
      success: true,
      orders,
    })
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
