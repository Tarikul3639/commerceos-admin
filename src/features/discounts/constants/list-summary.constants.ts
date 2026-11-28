import {
  TicketPercent,
  BadgePercent,
  BadgeX,
  CalendarClock,
  CalendarX,
  Ban,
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
    label: "Total Discounts",
    description: "All discount rules configured in the store.",
    icon: TicketPercent,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "active",
    label: "Active",
    description: "Currently enabled and available for use.",
    icon: BadgePercent,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "inactive",
    label: "Inactive",
    description: "Currently disabled and unavailable for use.",
    icon: BadgeX,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "scheduled",
    label: "Scheduled",
    description: "Set to become active at a future date.",
    icon: CalendarClock,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "expired",
    label: "Expired",
    description: "Passed its validity period and is no longer usable.",
    icon: CalendarX,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "exhausted",
    label: "Usage Exhausted",
    description: "Reached the maximum permitted number of uses.",
    icon: Ban,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
]
