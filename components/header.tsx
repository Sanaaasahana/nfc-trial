"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone, ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCart } from "@/hooks/use-cart"

export function Header() {
  const pathname = usePathname()
  const { getCartItemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Smartphone className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">NFCShop</h1>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/stores"
              className={cn(
                "text-muted-foreground hover:text-foreground transition-colors",
                pathname === "/stores" && "text-foreground font-medium",
              )}
            >
              Stores
            </Link>
            <Link
              href="/how-it-works"
              className={cn(
                "text-muted-foreground hover:text-foreground transition-colors",
                pathname === "/how-it-works" && "text-foreground font-medium",
              )}
            >
              How It Works
            </Link>
            <Link
              href="/store-login"
              className={cn(
                "text-muted-foreground hover:text-foreground transition-colors",
                pathname === "/store-login" && "text-foreground font-medium",
              )}
            >
              Store Login
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <Button variant="outline" size="sm" className="relative bg-transparent">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {getCartItemCount() > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {getCartItemCount()}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
