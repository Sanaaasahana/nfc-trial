import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { sessionId, otp } = await request.json()

    if (!sessionId || !otp) {
      return NextResponse.json({ error: "Session ID and OTP are required" }, { status: 400 })
    }

    // In real app, fetch session from database
    // For demo, we'll validate the demo OTP
    if (otp !== "123456") {
      return NextResponse.json({ error: "Invalid OTP. Please try again." }, { status: 400 })
    }

    // Mark OTP as verified
    const session = {
      id: sessionId,
      otpVerified: true,
      verifiedAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      session,
      message: "OTP verified successfully",
    })
  } catch (error) {
    console.error("Error verifying OTP:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
