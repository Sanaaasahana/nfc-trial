import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Mock product data - in real app this would come from database
const productData: Record<string, Record<string, any>> = {
  techhub: {
    "1": {
      id: 1,
      name: "Wireless Headphones",
      price: 199.99,
      image: "/wireless-headphones.png",
      storeName: "TechHub Electronics",
      storeSlug: "techhub",
      inStock: true,
    },
    "2": {
      id: 2,
      name: "Smartphone Case",
      price: 29.99,
      image: "/stylish-smartphone-case.png",
      storeName: "TechHub Electronics",
      storeSlug: "techhub",
      inStock: true,
    },
    "3": {
      id: 3,
      name: "Bluetooth Speaker",
      price: 79.99,
      image: "/bluetooth-speaker.png",
      storeName: "TechHub Electronics",
      storeSlug: "techhub",
      inStock: false,
    },
  },
  "fashion-forward": {
    "4": {
      id: 4,
      name: "Designer T-Shirt",
      price: 49.99,
      image: "/designer-t-shirt.png",
      storeName: "Fashion Forward",
      storeSlug: "fashion-forward",
      inStock: true,
    },
    "5": {
      id: 5,
      name: "Leather Handbag",
      price: 149.99,
      image: "/leather-handbag.png",
      storeName: "Fashion Forward",
      storeSlug: "fashion-forward",
      inStock: true,
    },
    "6": {
      id: 6,
      name: "Sunglasses",
      price: 89.99,
      image: "/designer-sunglasses.png",
      storeName: "Fashion Forward",
      storeSlug: "fashion-forward",
      inStock: true,
    },
  },
  "gourmet-delights": {
    "7": {
      id: 7,
      name: "Artisan Coffee Beans",
      price: 24.99,
      image: "/pile-of-coffee-beans.png",
      storeName: "Gourmet Delights",
      storeSlug: "gourmet-delights",
      inStock: true,
    },
    "8": {
      id: 8,
      name: "Organic Honey",
      price: 18.99,
      image: "/organic-honey.jpg",
      storeName: "Gourmet Delights",
      storeSlug: "gourmet-delights",
      inStock: true,
    },
    "9": {
      id: 9,
      name: "Gourmet Chocolate",
      price: 34.99,
      image: "/gourmet-chocolate-selection.png",
      storeName: "Gourmet Delights",
      storeSlug: "gourmet-delights",
      inStock: true,
    },
  },
}

// Store status - in real app this would come from database
const storeStatus: Record<string, boolean> = {
  techhub: true,
  "fashion-forward": true,
  "gourmet-delights": false,
}

export async function POST(request: NextRequest) {
  try {
    const { storename, productid } = await request.json()

    // Validate store exists and is open
    if (!storeStatus.hasOwnProperty(storename)) {
      return NextResponse.json({ error: "Store not found" }, { status: 404 })
    }

    if (!storeStatus[storename]) {
      return NextResponse.json({ error: "Store is currently closed" }, { status: 400 })
    }

    // Validate product exists in store
    if (!productData[storename] || !productData[storename][productid]) {
      return NextResponse.json({ error: "Product not found in this store" }, { status: 404 })
    }

    const product = productData[storename][productid]

    // Check if product is in stock
    if (!product.inStock) {
      return NextResponse.json({ error: "Product is out of stock" }, { status: 400 })
    }

    // Get current cart from cookies
    const cookieStore = cookies()
    const cartCookie = cookieStore.get("nfc-cart")
    let cart: any[] = []

    if (cartCookie) {
      try {
        cart = JSON.parse(cartCookie.value)
      } catch (error) {
        // Invalid cart data, start fresh
        cart = []
      }
    }

    // Check if product already in cart
    const existingItem = cart.find((item) => item.productId === product.id && item.storeSlug === product.storeSlug)

    if (existingItem) {
      return NextResponse.json({
        success: true,
        alreadyInCart: true,
        product,
        message: "Product already in cart",
      })
    }

    // Add product to cart
    const cartItem = {
      id: Date.now(), // Simple ID generation
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1, // Always 1 for NFC taps
      image: product.image,
      storeName: product.storeName,
      storeSlug: product.storeSlug,
      addedAt: new Date().toISOString(),
    }

    cart.push(cartItem)

    // Save updated cart to cookies
    const response = NextResponse.json({
      success: true,
      alreadyInCart: false,
      product,
      message: "Product added to cart successfully",
    })

    response.cookies.set("nfc-cart", JSON.stringify(cart), {
      httpOnly: false, // Allow client-side access
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    console.error("Error adding product to cart:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
