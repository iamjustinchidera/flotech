import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Luggage & Travel - FLOTECH',
  description: 'Durable luggage and travel gear at FLOTECH',
}

export default function LuggagePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Luggage & Travel"
          description="Travel in style with our premium luggage and travel gear"
          categoryFilter={["Travel"]}
        />
      </main>
      <Footer />
    </>
  )
}
