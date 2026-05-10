import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CategoryPage } from "@/components/category-page"

export const metadata = {
  title: 'Content Creator Gear - FLOTECH',
  description: 'Professional equipment for content creators at FLOTECH',
}

export default function ContentCreatorPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <CategoryPage
          title="Content Creator Props"
          description="Professional streaming and content creation equipment"
          categoryFilter={["Creator Gear"]}
        />
      </main>
      <Footer />
    </>
  )
}
