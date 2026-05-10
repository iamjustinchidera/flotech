"use client"

import { ShoppingCart, Search, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/context/cart-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

export function Header() {
  const { getItemCount } = useCart()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2">
              <div className="text-2xl font-bold tracking-tight text-foreground">
                FLOTECH
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/phones"
                className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
              >
                Phones & Tablets
              </Link>
              <Link
                href="/accessories"
                className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
              >
                Accessories
              </Link>
              <Link
                href="/gadgets"
                className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
              >
                Cool Gadgets
              </Link>
              <Link
                href="/content-creator"
                className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
              >
                Content Creator
              </Link>
            </nav>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form
              className="relative w-full"
              onSubmit={(e) => {
                e.preventDefault()
                if (searchQuery.trim()) {
                  router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
                  setSearchQuery("")
                }
              }}
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                className="w-full pl-10 bg-secondary border-0"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:flex"
              onClick={() => {
                const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement
                if (searchInput) searchInput.focus()
              }}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getItemCount() > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                    {getItemCount()}
                  </span>
                )}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link
                    href="/phones"
                    className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Phones & Tablets
                  </Link>
                  <Link
                    href="/accessories"
                    className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Accessories
                  </Link>
                  <Link
                    href="/gadgets"
                    className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Cool Gadgets
                  </Link>
                  <Link
                    href="/content-creator"
                    className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Content Creator Props
                  </Link>
                  <Link
                    href="/cart"
                    className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Cart ({getItemCount()})
                  </Link>
                  <Link
                    href="/search"
                    className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors"
                  >
                    Search
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
