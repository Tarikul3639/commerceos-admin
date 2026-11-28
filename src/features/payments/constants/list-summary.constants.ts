import {
  ShoppingBag,
  Clock3,
  PackageCheck,
  Truck,
  CheckCircle2,
  XCircle,
  DollarSign,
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
    label: "Total Transactions",
    description: "All payment transactions across every payment status.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "paid",
    label: "Paid",
    description: "Number of paid in the system.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "pending",
    label: "Pending",
    description: "Awaiting the next step or required action.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "failed",
    label: "Failed",
    description: "Could not be delivered or processed successfully.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "refunded",
    label: "Refunded",
    description: "Number of refunded in the system.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "totalPaidAmount",
    label: "Paid Amount",
    description: "Total funds successfully collected from customers.",
    icon: XCircle,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  {
    key: "totalRefundAmount",
    label: "Refund Amount",
    description: "Total funds returned to customers.",
    icon: DollarSign,
    className: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
]