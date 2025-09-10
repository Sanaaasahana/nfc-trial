import { type NextRequest, NextResponse } from "next/server"
import { authService } from "@/lib/auth-service"

export async function GET(request: NextRequest) {
  try {
    const auth = await authService.authenticateRequest(request)

    if (!auth.authenticated) {
      return NextResponse.json({ error: auth.error || "Unauthorized" }, { status: 401 })
    }

    // Demo customers data
    const customers = [
      {
        id: 1,
        name: "John Doe",
        phone: "+1 (555) 123-4567",
        email: "john.doe@email.com",
        totalOrders: 5,
        totalSpent: 847.45,
        firstOrderDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        lastOrderDate: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        status: "Active",
      },
      {
        id: 2,
        name: "Jane Smith",
        phone: "+1 (555) 987-6543",
        email: "jane.smith@email.com",
        totalOrders: 3,
        totalSpent: 425.67,
        firstOrderDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        lastOrderDate: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        status: "Active",
      },
      {
        id: 3,
        name: "Mike Johnson",
        phone: "+1 (555) 456-7890",
        email: "mike.johnson@email.com",
        totalOrders: 8,
        totalSpent: 1234.89,
        firstOrderDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
        lastOrderDate: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        status: "Active",
      },
      {
        id: 4,
        name: "Sarah Wilson",
        phone: "+1 (555) 321-0987",
        email: "sarah.wilson@email.com",
        totalOrders: 2,
        totalSpent: 156.78,
        firstOrderDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        lastOrderDate: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        status: "Active",
      },
      {
        id: 5,
        name: "David Brown",
        phone: "+1 (555) 654-3210",
        email: "david.brown@email.com",
        totalOrders: 1,
        totalSpent: 79.99,
        firstOrderDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
        lastOrderDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
        status: "Inactive",
      },
    ]

    return NextResponse.json({
      success: true,
      customers,
    })
  } catch (error) {
    console.error("Error fetching customers:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
