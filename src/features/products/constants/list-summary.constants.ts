import {
  ShoppingBag,
  Clock3,
  PackageCheck,
  Truck,
  CheckCircle2,
  XCircle,
  DollarSign,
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
    key: "total",
    label: "Total Products",
    description: "All products registered in the product catalog.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "published",
    label: "Published",
    description: "Live and visible to customers in the storefront.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "draft",
    label: "Draft",
    description: "Saved but not yet published to the storefront.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "proposed",
    label: "Proposed",
    description: "Submitted for review before publication.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "featured",
    label: "Featured",
    description: "Highlighted for prominent placement in the storefront.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "lowStock",
    label: "Low Stock",
    description: "Quantity is at or below the configured low-stock threshold.",
    icon: XCircle,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  {
    key: "outOfStock",
    label: "Out of Stock",
    description: "No inventory is currently available.",
    icon: DollarSign,
    className: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
]