import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Accessories - FLOTECH',
  description: 'Shop phone cases, chargers, and more at FLOTECH',
}

export default function AccessoriesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Phone Accessories"
          description="Find everything you need to protect and enhance your devices"
          categoryFilter={["Accessories"]}
        />
      </main>
      <Footer />
    </>
  )
}
