import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, MapPin, Clock, Star } from "lucide-react"
import Link from "next/link"

// Mock data - in real app this would come from database
const stores = [
  {
    id: 1,
    name: "TechHub Electronics",
    slug: "techhub",
    description: "Latest gadgets and electronics with cutting-edge technology",
    address: "123 Tech Street, Silicon Valley",
    rating: 4.8,
    totalProducts: 45,
    category: "Electronics",
    isOpen: true,
    image: "/electronics-store-interior.png",
  },
  {
    id: 2,
    name: "Fashion Forward",
    slug: "fashion-forward",
    description: "Trendy clothing and accessories for the modern lifestyle",
    address: "456 Style Avenue, Fashion District",
    rating: 4.6,
    totalProducts: 78,
    category: "Fashion",
    isOpen: true,
    image: "/fashion-store-boutique.png",
  },
  {
    id: 3,
    name: "Gourmet Delights",
    slug: "gourmet-delights",
    description: "Premium food and beverages from around the world",
    address: "789 Culinary Lane, Food Court",
    rating: 4.9,
    totalProducts: 32,
    category: "Food & Beverage",
    isOpen: false,
    image: "/gourmet-food-store.png",
  },
]

export default function StoresPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Browse Stores</h1>
            <p className="text-muted-foreground">Discover amazing products from our partner stores</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <Card key={store.id} className="hover:shadow-lg transition-all duration-200 group">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={store.image || "/placeholder.svg"}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{store.name}</CardTitle>
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {store.category}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{store.rating}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <CardDescription className="mb-4 line-clamp-2">{store.description}</CardDescription>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {store.address}
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {store.totalProducts} products
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span className={store.isOpen ? "text-green-600" : "text-red-600"}>
                          {store.isOpen ? "Open" : "Closed"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link href={`/stores/${store.slug}`}>
                    <Button className="w-full" disabled={!store.isOpen}>
                      {store.isOpen ? "Visit Store" : "Store Closed"}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
