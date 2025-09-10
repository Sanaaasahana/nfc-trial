import Link from "next/link"
import { Smartphone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 px-4 mt-auto">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Smartphone className="h-5 w-5 text-primary-foreground" />
              </div>
              <h4 className="text-lg font-bold text-foreground">NFCShop</h4>
            </div>
            <p className="text-muted-foreground">The future of shopping with NFC technology</p>
          </div>
          <div>
            <h5 className="font-semibold text-foreground mb-4">For Customers</h5>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/how-it-works" className="hover:text-foreground transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/stores" className="hover:text-foreground transition-colors">
                  Browse Stores
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-foreground transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-foreground mb-4">For Stores</h5>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/store-login" className="hover:text-foreground transition-colors">
                  Store Login
                </Link>
              </li>
              <li>
                <Link href="/store-signup" className="hover:text-foreground transition-colors">
                  Join Platform
                </Link>
              </li>
              <li>
                <Link href="/store-features" className="hover:text-foreground transition-colors">
                  Features
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-foreground mb-4">Contact</h5>
            <ul className="space-y-2 text-muted-foreground">
              <li>support@nfcshop.com</li>
              <li>+1 (555) 123-4567</li>
              <li>24/7 Customer Support</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 NFCShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
