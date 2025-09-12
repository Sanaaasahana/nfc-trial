import { type NextRequest, NextResponse } from "next/server"
import { getAdminSession } from "@/lib/auth"
import { sendEmail, createApprovalEmail, createDenialEmail } from "@/lib/email"
import { approveOrDenyStore } from "@/lib/db"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession()

    if (!session?.isAuthenticated) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { storeId, email, action, reason } = await request.json()

    if (!storeId || !email || !action) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (action !== "approve" && action !== "deny") {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 })
    }

    await approveOrDenyStore(storeId, action)

    // Send appropriate email
    let emailSent = false
    if (action === "approve") {
      const emailTemplate = createApprovalEmail(storeId, email)
      emailSent = await sendEmail(emailTemplate)
    } else {
      const emailTemplate = createDenialEmail(storeId, email, reason)
      emailSent = await sendEmail(emailTemplate)
    }

    return NextResponse.json({
      success: true,
      message: `Store ${action}d successfully`,
      emailSent,
    })
  } catch (error) {
    console.error("Store approval error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
