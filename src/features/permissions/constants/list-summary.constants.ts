import { KeyRound, ShieldCheck } from "lucide-react"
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
    key: "totalAssignments",
    label: "Permission Assignments",
    description: "Individual permission links assigned to roles.",
    icon: KeyRound,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "assignedRoles",
    label: "Roles with Permissions",
    description: "Distinct roles that have at least one permission assigned.",
    icon: ShieldCheck,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
]
