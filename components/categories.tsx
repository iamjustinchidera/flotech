import { Card } from "@/components/ui/card"

const categories = [
  {
    name: "Phones & Tablets",
    description: "Latest smartphones and tablets",
    image: "/category-smartphones.jpg",
    href: "#phones",
  },
  {
    name: "Phone Accessories",
    description: "Cases, chargers, and screen protectors",
    image: "/category-phone-accessories.jpg",
    href: "#accessories",
  },
  {
    name: "Cool Gadgets",
    description: "Innovative tech and smart devices",
    image: "/category-cool-gadgets.jpg",
    href: "#gadgets",
  },
  {
    name: "Content Creator Props",
    description: "Ring lights, stands, and streaming gear",
    image: "/category-content-creator.jpg",
    href: "#content-creator",
  },
  {
    name: "Smartwatches & Wearables",
    description: "Smart watches and fitness trackers",
    image: "/category-smartwatches.jpg",
    href: "#smartwatches",
  },
  {
    name: "Earbuds & Headphones",
    description: "Premium audio equipment",
    image: "/category-earbuds-audio.jpg",
    href: "#earbuds",
  },
  {
    name: "Luggage & Travel",
    description: "Durable travel gear and luggage",
    image: "/category-travel-luggage.jpg",
    href: "#luggage",
  },
]

export function Categories() {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Browse by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find exactly what you need in our wide selection of premium gadgets
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 auto-rows-max">
          {categories.map((category) => (
            <a key={category.name} href={category.href} className="group">
              <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
