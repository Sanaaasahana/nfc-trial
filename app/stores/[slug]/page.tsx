import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Phone, Mail, ArrowLeft, Smartphone } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

// Mock data - in real app this would come from database
const storeData = {
  techhub: {
    id: 1,
    name: "TechHub Electronics",
    description:
      "Your one-stop destination for the latest gadgets and electronics. We offer cutting-edge technology products with excellent customer service.",
    address: "123 Tech Street, Silicon Valley",
    phone: "+1 (555) 123-4567",
    email: "contact@techhub.com",
    rating: 4.8,
    totalReviews: 324,
    category: "Electronics",
    isOpen: true,
    products: [
      {
        id: 1,
        name: "Wireless Headphones",
        description: "Premium noise-cancelling wireless headphones",
        price: 199.99,
        image: "/wireless-headphones.png",
        nfcTagId: "NFC_TECH_001",
        inStock: true,
      },
      {
        id: 2,
        name: "Smartphone Case",
        description: "Protective case for latest smartphone models",
        price: 29.99,
        image: "/stylish-smartphone-case.png",
        nfcTagId: "NFC_TECH_002",
        inStock: true,
      },
      {
        id: 3,
        name: "Bluetooth Speaker",
        description: "Portable waterproof Bluetooth speaker",
        price: 79.99,
        image: "/bluetooth-speaker.png",
        nfcTagId: "NFC_TECH_003",
        inStock: false,
      },
    ],
  },
  "fashion-forward": {
    id: 2,
    name: "Fashion Forward",
    description:
      "Trendy clothing and accessories for the modern lifestyle. Discover the latest fashion trends and express your unique style.",
    address: "456 Style Avenue, Fashion District",
    phone: "+1 (555) 234-5678",
    email: "hello@fashionforward.com",
    rating: 4.6,
    totalReviews: 189,
    category: "Fashion",
    isOpen: true,
    products: [
      {
        id: 4,
        name: "Designer T-Shirt",
        description: "Premium cotton designer t-shirt",
        price: 49.99,
        image: "/designer-t-shirt.png",
        nfcTagId: "NFC_FASH_001",
        inStock: true,
      },
      {
        id: 5,
        name: "Leather Handbag",
        description: "Genuine leather handbag with multiple compartments",
        price: 149.99,
        image: "/leather-handbag.png",
        nfcTagId: "NFC_FASH_002",
        inStock: true,
      },
      {
        id: 6,
        name: "Sunglasses",
        description: "UV protection designer sunglasses",
        price: 89.99,
        image: "/designer-sunglasses.png",
        nfcTagId: "NFC_FASH_003",
        inStock: true,
      },
    ],
  },
  "gourmet-delights": {
    id: 3,
    name: "Gourmet Delights",
    description:
      "Premium food and beverages from around the world. Experience exceptional flavors and quality ingredients.",
    address: "789 Culinary Lane, Food Court",
    phone: "+1 (555) 345-6789",
    email: "info@gourmetdelights.com",
    rating: 4.9,
    totalReviews: 267,
    category: "Food & Beverage",
    isOpen: false,
    products: [
      {
        id: 7,
        name: "Artisan Coffee Beans",
        description: "Premium single-origin coffee beans",
        price: 24.99,
        image: "/pile-of-coffee-beans.png",
        nfcTagId: "NFC_GOUR_001",
        inStock: true,
      },
      {
        id: 8,
        name: "Organic Honey",
        description: "Raw organic wildflower honey",
        price: 18.99,
        image: "/organic-honey.jpg",
        nfcTagId: "NFC_GOUR_002",
        inStock: true,
      },
      {
        id: 9,
        name: "Gourmet Chocolate",
        description: "Handcrafted dark chocolate selection",
        price: 34.99,
        image: "/gourmet-chocolate-selection.png",
        nfcTagId: "NFC_GOUR_003",
        inStock: true,
      },
    ],
  },
}

interface StorePageProps {
  params: {
    slug: string
  }
}

export default function StorePage({ params }: StorePageProps) {
  const store = storeData[params.slug as keyof typeof storeData]

  if (!store) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto">
          {/* Back Navigation */}
          <Link
            href="/stores"
            className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Stores
          </Link>

          {/* Store Header */}
          <div className="bg-card rounded-lg p-6 mb-8 border">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-foreground">{store.name}</h1>
                  <Badge variant="secondary">{store.category}</Badge>
                  <Badge variant={store.isOpen ? "default" : "destructive"}>{store.isOpen ? "Open" : "Closed"}</Badge>
                </div>

                <div className="flex items-center gap-1 mb-4">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{store.rating}</span>
                  <span className="text-muted-foreground">({store.totalReviews} reviews)</span>
                </div>

                <p className="text-muted-foreground mb-4">{store.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    {store.address}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 mr-2" />
                    {store.phone}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 mr-2" />
                    {store.email}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Products</h2>

            {!store.isOpen && (
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
                <p className="text-destructive font-medium">
                  This store is currently closed. Products cannot be added to cart.
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {store.products.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <Badge variant={product.inStock ? "default" : "secondary"}>
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold text-primary">${product.price}</div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <CardDescription className="mb-4">{product.description}</CardDescription>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Smartphone className="h-4 w-4 mr-2" />
                        NFC Tag: {product.nfcTagId}
                      </div>
                    </div>

                    <Button className="w-full" disabled={!store.isOpen || !product.inStock}>
                      {!store.isOpen ? "Store Closed" : !product.inStock ? "Out of Stock" : "Tap NFC to Add"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
