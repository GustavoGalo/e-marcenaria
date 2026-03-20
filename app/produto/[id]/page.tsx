import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { ProductCustomizer } from "@/components/product-customizer"
import { getProduct, products } from "@/lib/products"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProduct(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Voltar ao catálogo
        </Link>
        <ProductCustomizer product={product} />
      </main>
    </div>
  )
}
