import { UsersRound, UserCheck, UserX, UserRoundX } from "lucide-react"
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
    label: "Total Employees",
    description: "All employee accounts registered in the admin panel.",
    icon: UsersRound,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "active",
    label: "Active",
    description: "Currently enabled and available for use.",
    icon: UserCheck,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "inactive",
    label: "Inactive",
    description: "Currently disabled and unavailable for use.",
    icon: UserX,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "suspended",
    label: "Suspended",
    description: "Accounts temporarily restricted from normal activity.",
    icon: UserRoundX,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
]
