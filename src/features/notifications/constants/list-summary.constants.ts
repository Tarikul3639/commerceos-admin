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
    label: "Total Notifications",
    description: "All notifications generated across the system.",
    icon: ShoppingBag,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "unread",
    label: "Unread",
    description: "Not opened or viewed by the recipient yet.",
    icon: Clock3,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "read",
    label: "Read",
    description: "Already opened or viewed by the recipient.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "success",
    label: "Success",
    description: "Reports successful operations.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "warning",
    label: "Warning",
    description: "Highlights a potential issue that may need attention.",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "error",
    label: "Error",
    description: "Reports an error that may require investigation.",
    icon: XCircle,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
]