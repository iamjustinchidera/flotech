import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Cool Gadgets - FLOTECH',
  description: 'Explore innovative gadgets and smart devices at FLOTECH',
}

export default function GadgetsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Cool Gadgets"
          description="Discover innovative tech gadgets to make your life easier"
          categoryFilter={["Gadgets"]}
        />
      </main>
      <Footer />
    </>
  )
}
