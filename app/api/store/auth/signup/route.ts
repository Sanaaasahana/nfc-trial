import { type NextRequest, NextResponse } from "next/server"

// Mock store registration - in real app, this would save to database
const pendingStores: Array<{
  storeId: string
  email: string
  password: string
  status: string
  createdAt: string
}> = []

export async function POST(request: NextRequest) {
  try {
    const { storeId, password, email } = await request.json()

    if (!storeId || !password || !email) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Check if store ID already exists
    const existingStore = pendingStores.find((store) => store.storeId === storeId)
    if (existingStore) {
      return NextResponse.json({ error: "Store ID already exists" }, { status: 409 })
    }

    // Add to pending stores
    pendingStores.push({
      storeId,
      email,
      password, // In real app, hash this password
      status: "pending",
      createdAt: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: "Registration submitted for approval",
    })
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

// Export pending stores for admin access
export async function GET() {
  return NextResponse.json({ stores: pendingStores })
}
