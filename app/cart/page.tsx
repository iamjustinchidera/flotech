'use client'

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/context/cart-context"
import { Trash2, Plus, Minus } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice } = useCart()

  const handleCheckout = () => {
    if (items.length === 0) return

    const orderSummary = items
      .map((item) => `${item.name} x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}`)
      .join('\n')

    const totalPrice = getTotalPrice()
    const message = `Hi, I would like to place an order:\n\n${orderSummary}\n\nTotal: ₦${totalPrice.toLocaleString()}`

    window.open(`https://wa.me/2349166409655?text=${encodeURIComponent(message)}`, '_blank')
  }

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="flex-1">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center max-w-md mx-auto space-y-6">
              <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Your cart is empty</h1>
                <p className="text-muted-foreground">Start shopping to add items to your cart</p>
              </div>
              <Link href="/">
                <Button size="lg" className="w-full">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">Shopping Cart</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="p-4 flex gap-4">
                  <div className="relative w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold">₦{(item.price * item.quantity).toLocaleString()}</span>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 ml-2"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 space-y-6 sticky top-4">
                <h2 className="text-xl font-bold">Order Summary</h2>

                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.name} x{item.quantity}</span>
                      <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₦{getTotalPrice().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className="text-sm">Free</span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold mb-4">
                    <span>Total</span>
                    <span>₦{getTotalPrice().toLocaleString()}</span>
                  </div>

                  <Button
                    size="lg"
                    className="w-full mb-3"
                    onClick={handleCheckout}
                  >
                    Order via WhatsApp
                  </Button>

                  <Link href="/">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full"
                    >
                      Continue Shopping
                    </Button>
                  </Link>
                </div>

                <div className="p-3 bg-muted rounded-lg text-sm text-muted-foreground">
                  <p>Pay on delivery available. Fast Lagos shipping.</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
