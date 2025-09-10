import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { sessionId } = await request.json()

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID is required" }, { status: 400 })
    }

    // Generate new OTP
    const otp = "123456" // Demo OTP

    // In real app, update session in database and send SMS
    console.log(`[DEMO] New OTP for session ${sessionId}: ${otp}`)

    return NextResponse.json({
      success: true,
      message: "New OTP sent successfully",
    })
  } catch (error) {
    console.error("Error resending OTP:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
