import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Earbuds & Headphones - FLOTECH',
  description: 'Premium audio equipment at FLOTECH',
}

export default function EarbudsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Earbuds & Headphones"
          description="Experience premium audio with our selection of earbuds and headphones"
          categoryFilter={["Audio"]}
        />
      </main>
      <Footer />
    </>
  )
}
