import { MailCheck, MailClock, MailX, MessagesSquare } from "lucide-react"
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
    label: "Total messages",
    description: "All channel delivery records.",
    icon: MessagesSquare,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "accepted",
    label: "Accepted / sent",
    description: "Accepted by a provider or sent by the channel.",
    icon: MailCheck,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "pending",
    label: "Pending",
    description: "Waiting to be processed or retried.",
    icon: MailClock,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "failed",
    label: "Failed",
    description: "Delivery failed and may need attention.",
    icon: MailX,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
]
