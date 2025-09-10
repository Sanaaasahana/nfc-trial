import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { storeId, password } = await request.json()

    if (!storeId || !password) {
      return NextResponse.json({ error: "Store ID and password are required" }, { status: 400 })
    }

    // Demo store credentials (in real app, validate against database)
    const demoStores = {
      "tech-store": {
        id: "tech-store",
        name: "TechHub Electronics",
        password: "admin123",
        category: "Electronics",
        description: "Premium electronics and gadgets",
      },
      "fashion-boutique": {
        id: "fashion-boutique",
        name: "Style & Grace Boutique",
        password: "admin123",
        category: "Fashion",
        description: "Trendy fashion and accessories",
      },
      "home-decor": {
        id: "home-decor",
        name: "Cozy Home Decor",
        password: "admin123",
        category: "Home & Garden",
        description: "Beautiful home decoration items",
      },
    }

    const store = demoStores[storeId as keyof typeof demoStores]

    if (!store || store.password !== password) {
      return NextResponse.json({ error: "Invalid store ID or password" }, { status: 401 })
    }

    // Generate demo token
    const token = `token_${storeId}_${Date.now()}`

    // Remove password from response
    const { password: _, ...storeInfo } = store

    return NextResponse.json({
      success: true,
      token,
      store: storeInfo,
      message: "Login successful",
    })
  } catch (error) {
    console.error("Error during admin login:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
