import { ShoppingBag, Clock3, PackageCheck } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface SummaryMetric {
  key: string
  label: string
  description: string
  icon: LucideIcon
  className: string
}

export const summaryMetrics: SummaryMetric[] = [
  {
    key: "total",
    label: "Total Wishlists",
    description: "All wishlists created by customers.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "customersWithWishlist",
    label: "Customers with Wishlist",
    description: "Distinct customers who have saved at least one wishlist.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "totalItems",
    label: "Wishlist Items",
    description: "Combined number of products saved across wishlists.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
]