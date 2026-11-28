import {
  PackageX,
  Clock,
  ClipboardCheck,
  CircleDollarSign,
  PackageCheck,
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
    label: "Total Returns",
    description: "All customer return requests across every status.",
    icon: PackageX,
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
    key: "approved",
    label: "Approved",
    description: "Reviewed and approved to proceed.",
    icon: ClipboardCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "partiallyPaid",
    label: "Partially Paid",
    description: "Number of partially paid in the system.",
    icon: CircleDollarSign,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "completed",
    label: "Completed",
    description: "Successfully finished and closed.",
    icon: PackageCheck,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "rejected",
    label: "Rejected",
    description: "Reviewed and declined.",
    icon: Ban,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
]
