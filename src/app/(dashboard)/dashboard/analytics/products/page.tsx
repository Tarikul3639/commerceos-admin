import type { Metadata } from "next"
import { ProductPerformanceContent } from "@/features/product-performance/components/product-performance-content"

export const metadata: Metadata = {
  title: "Product Performance",
  description: "Wishlist, cart and order performance by product.",
}

export default function ProductPerformancePage() {
  return <ProductPerformanceContent />
}
