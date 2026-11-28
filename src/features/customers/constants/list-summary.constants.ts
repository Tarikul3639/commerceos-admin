import {
  ShoppingBag,
  Clock3,
  PackageCheck,
  Truck,
  CheckCircle2,
  XCircle,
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
    label: "Total Customers",
    description: "All customer accounts registered in the store.",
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
    key: "inactive",
    label: "Inactive",
    description: "Currently disabled and unavailable for use.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "suspended",
    label: "Suspended",
    description: "Accounts temporarily restricted from normal activity.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "unverified",
    label: "Unverified",
    description: "Accounts that have not completed the verification process.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "newThisMonth",
    label: "New This Month",
    description: "Customers registered since the start of this month.",
    icon: XCircle,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
]