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
    label: "Total Reservations",
    description: "All inventory reservations across every status.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "active",
    label: "Active",
    description: "Currently enabled and available for use.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "consumed",
    label: "Consumed",
    description: "Number of consumed in the system.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "expired",
    label: "Expired",
    description: "Passed its validity period and is no longer usable.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "released",
    label: "Released",
    description: "Number of released in the system.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
]