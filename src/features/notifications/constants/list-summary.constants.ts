import { Bell, BellDot, BellRing } from "lucide-react"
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
    label: "Total Notifications",
    description: "All notifications generated across the system.",
    icon: Bell,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "unread",
    label: "Unread",
    description: "Not opened or viewed by the recipient yet.",
    icon: BellDot,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "read",
    label: "Read",
    description: "Already opened or viewed by the recipient.",
    icon: BellRing,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
]
