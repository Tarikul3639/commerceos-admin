import {
  CalendarCheck,
  Lock,
  PackageCheck,
  CalendarX,
  LockOpen,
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
    icon: CalendarCheck,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "active",
    label: "Active",
    description: "Currently enabled and available for use.",
    icon: Lock,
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
    icon: CalendarX,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "released",
    label: "Released",
    description: "Number of released in the system.",
    icon: LockOpen,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
]
