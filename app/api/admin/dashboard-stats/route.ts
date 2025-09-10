import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Demo dashboard statistics
    const stats = {
      totalOrders: 156,
      revenue: 12450.75,
      totalProducts: 48,
      totalCustomers: 89,
      lowStockCount: 3,
    }

    const recentOrders = [
      {
        id: "ORD001",
        customerName: "John Doe",
        total: 299.99,
        status: "Confirmed",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "ORD002",
        customerName: "Jane Smith",
        total: 149.5,
        status: "Processing",
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "ORD003",
        customerName: "Mike Johnson",
        total: 89.99,
        status: "Confirmed",
        createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      },
    ]

    const lowStockItems = [
      {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        stock: 2,
        image: "/placeholder.svg",
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        stock: 1,
        image: "/placeholder.svg",
      },
      {
        id: 3,
        name: "Phone Case",
        price: 24.99,
        stock: 3,
        image: "/placeholder.svg",
      },
    ]

    return NextResponse.json({
      success: true,
      stats,
      recentOrders,
      lowStockItems,
    })
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
