import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Phones & Tablets - FLOTECH',
  description: 'Shop the latest phones and tablets at FLOTECH',
}

export default function PhonesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Phones & Tablets"
          description="Browse our premium selection of smartphones and tablets"
          categoryFilter={[]}
        />
      </main>
      <Footer />
    </>
  )
}
