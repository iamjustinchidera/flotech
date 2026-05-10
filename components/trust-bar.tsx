import { CheckCircle, Truck, Shield } from "lucide-react"

export function TrustBar() {
  return (
    <section className="bg-secondary/50 border-y border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="grid sm:grid-cols-3 gap-8">
          <div className="flex items-center justify-center gap-3">
            <Truck className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold text-sm">Fast Delivery in Lagos</p>
              <p className="text-xs text-muted-foreground">Quick shipping nationwide</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <CheckCircle className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold text-sm">Pay on Delivery</p>
              <p className="text-xs text-muted-foreground">Secure & convenient</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Shield className="h-6 w-6 text-primary" />
            <div>
              <p className="font-semibold text-sm">100% Genuine</p>
              <p className="text-xs text-muted-foreground">Authentic products only</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
