import {
  ShoppingBasket,
  Clock,
  PackageCheck,
  Ban,
  Banknote,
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
    label: "Total Purchases",
    description: "All purchase orders created for suppliers.",
    icon: ShoppingBasket,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "pending",
    label: "Pending",
    description: "Awaiting the next step or required action.",
    icon: Clock,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "received",
    label: "Received",
    description: "Number of received in the system.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    description: "Cancelled before completion.",
    icon: Ban,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "totalPurchaseValue",
    label: "Purchase Value",
    description: "Combined cost of goods ordered from suppliers.",
    icon: Banknote,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
]
