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
    label: "Total Activities",
    description: "All recorded activities across the system.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "create",
    label: "Created",
    description: "Records actions that created new entries.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "update",
    label: "Updated",
    description: "Records changes made to existing entries.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "delete",
    label: "Deleted",
    description: "Records actions that removed existing entries.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "login",
    label: "Logins",
    description: "Records user sign-in events.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
]