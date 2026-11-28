import {
  ShoppingBag,
  Clock3,
  PackageCheck,
  Truck,
  CheckCircle2,
  XCircle,
} from "lucide-react"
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
    key: "totalRecords",
    label: "Stock Records",
    description: "Inventory records across products and variants.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "productRecords",
    label: "Product Stock Records",
    description: "Inventory records tracked at the product level.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "variantRecords",
    label: "Variant Stock Records",
    description: "Inventory records tracked for individual variants.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "totalStockUnits",
    label: "Total Stock Units",
    description: "Combined quantity of units currently held in inventory.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "lowStock",
    label: "Low Stock",
    description: "Quantity is at or below the configured low-stock threshold.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "outOfStock",
    label: "Out of Stock",
    description: "No inventory is currently available.",
    icon: XCircle,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
]