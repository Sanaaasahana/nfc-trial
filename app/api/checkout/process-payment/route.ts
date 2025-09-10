import { type NextRequest, NextResponse } from "next/server"
import { smsService } from "@/lib/sms-service"

export async function POST(request: NextRequest) {
  try {
    const { sessionId, paymentMethod, paymentData } = await request.json()

    if (!sessionId || !paymentMethod) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Simulate payment processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate transaction ID
    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Create order (in real app, save to database)
    const order = {
      id: `ORD${Date.now()}`,
      sessionId,
      customerName: "John Doe", // Would come from session
      customerPhone: "+1 (555) 123-4567", // Would come from session
      items: [
        // Would come from session cart
        {
          id: 1,
          name: "Sample Product",
          price: 99.99,
          quantity: 1,
          image: "/placeholder.svg",
          storeName: "Sample Store",
        },
      ],
      subtotal: 99.99,
      tax: 8.0,
      total: 107.99,
      paymentMethod,
      transactionId,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    }

    const receiptResult = await smsService.sendReceipt(order.customerPhone, {
      orderId: order.id,
      customerName: order.customerName,
      total: order.total,
      items: order.items,
    })

    if (!receiptResult.success) {
      console.error("Failed to send receipt:", receiptResult.error)
      // Continue anyway in demo mode
    }

    console.log(`[DEMO] Payment processed: ${transactionId}`)
    console.log(`[DEMO] SMS receipt sent to customer`)

    return NextResponse.json({
      success: true,
      order,
      message: "Payment processed successfully",
    })
  } catch (error) {
    console.error("Error processing payment:", error)
    return NextResponse.json({ error: "Payment failed. Please try again." }, { status: 500 })
  }
}
