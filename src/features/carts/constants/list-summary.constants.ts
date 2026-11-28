import { ShoppingCart, ShoppingBasket, Package } from "lucide-react"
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
    label: "Total Carts",
    description: "All customer shopping carts, including empty carts.",
    icon: ShoppingCart,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "active",
    label: "With Items",
    description: "Currently enabled and available for use.",
    icon: ShoppingBasket,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "empty",
    label: "Empty",
    description: "Carts that currently contain no products.",
    icon: ShoppingCart,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "totalItems",
    label: "Cart Items",
    description: "Combined number of products saved across all carts.",
    icon: Package,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
]
