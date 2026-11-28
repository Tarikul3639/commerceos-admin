import {
  ShoppingBag,
  Clock3,
  PackageCheck,
  Truck,
  CheckCircle2,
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
    label: "Total Banners",
    description: "All promotional banners, regardless of status.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "active",
    label: "Active",
    description: "Currently enabled and available for display.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "inactive",
    label: "Inactive",
    description: "Currently disabled and hidden from the storefront.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "scheduled",
    label: "Scheduled",
    description: "Set to become visible at a future date.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "expired",
    label: "Expired",
    description: "Passed the display period and is no longer active.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
]
