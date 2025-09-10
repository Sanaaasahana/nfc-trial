import { type NextRequest, NextResponse } from "next/server"
import { smsService } from "@/lib/sms-service"

export async function POST(request: NextRequest) {
  try {
    const { name, phone, cart, total } = await request.json()

    // Validate input
    if (!name || !phone || !cart || cart.length === 0) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString() // 6-digit OTP
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Calculate totals
    const subtotal = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0)
    const tax = subtotal * 0.08
    const calculatedTotal = subtotal + tax

    // Create checkout session
    const session = {
      id: sessionId,
      name: name.trim(),
      phone: phone.trim(),
      cart,
      subtotal,
      tax,
      total: calculatedTotal,
      otp,
      otpVerified: false,
      otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
      createdAt: new Date().toISOString(),
    }

    const smsResult = await smsService.sendOTP(phone.trim(), otp)

    if (!smsResult.success) {
      console.error("Failed to send OTP:", smsResult.error)
      // Continue anyway in demo mode
    }

    console.log(`[DEMO] OTP for ${phone}: ${otp}`)

    return NextResponse.json({
      success: true,
      session,
      message: "OTP sent successfully",
    })
  } catch (error) {
    console.error("Error initiating checkout:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
