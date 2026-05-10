import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Smartwatches & Wearables - FLOTECH',
  description: 'Latest smartwatches and fitness trackers at FLOTECH',
}

export default function SmartwatchesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Smartwatches & Wearables"
          description="Stay connected with our collection of smartwatches and fitness trackers"
          categoryFilter={["Wearables"]}
        />
      </main>
      <Footer />
    </>
  )
}
