"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/context/cart-context"
import { useToast } from "@/hooks/use-toast"

export const products = [
  {
    id: 1,
    name: "JBL Headphones",
    category: "Audio",
    price: 45000,
    image: "/jbl-headphones.jpg",
    badge: "New",
  },
  {
    id: 2,
    name: "Soundcore Earbuds",
    category: "Audio",
    price: 28000,
    image: "/soundcore-earbuds.jpg",
    badge: "Popular",
  },
  {
    id: 3,
    name: "20-inch Luggage with Password Lock",
    category: "Travel",
    price: 35000,
    image: "/luggage-20-inch.jpg",
    badge: "Deal",
  },
  {
    id: 4,
    name: "Electronic Pedicure Tool",
    category: "Gadgets",
    price: 12000,
    image: "/pedicure-tool.jpg",
    badge: null,
  },
  {
    id: 5,
    name: "Ring Light Stand",
    category: "Creator Gear",
    price: 18000,
    image: "/ring-light-stand.jpg",
    badge: "Hot",
  },
  {
    id: 6,
    name: "Wireless Charger",
    category: "Accessories",
    price: 8500,
    image: "/wireless-charger.jpg",
    badge: "Sale",
  },
  {
    id: 7,
    name: "Premium Phone Case",
    category: "Accessories",
    price: 3500,
    image: "/phone-case.jpg",
    badge: "Limited",
  },
  {
    id: 8,
    name: "Smartwatch Pro",
    category: "Wearables",
    price: 22000,
    image: "/smartwatch-pro.jpg",
    badge: "Premium",
  },
]

export function FeaturedProducts() {
  const [favorites, setFavorites] = useState<number[]>([])
  const { addItem } = useCart()
  const { toast } = useToast()

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Products</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Best sellers and latest arrivals in premium gadgets
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {product.badge}
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm hover:bg-background"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart className={`h-5 w-5 ${favorites.includes(product.id) ? "fill-primary text-primary" : ""}`} />
                </Button>
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{product.category}</p>
                  <h3 className="font-semibold text-base line-clamp-2">{product.name}</h3>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold">₦{product.price.toLocaleString()}</span>
                </div>
                <Button 
                  size="sm" 
                  className="w-full gap-2"
                  onClick={() => handleAddToCart(product)}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
