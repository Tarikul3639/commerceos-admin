import { Mail, MailCheck, MailClock, MailX } from "lucide-react"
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
    label: "Total Emails",
    description: "All email messages tracked by the system.",
    icon: Mail,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "sent",
    label: "Sent",
    description: "Successfully sent to the intended recipients.",
    icon: MailCheck,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "pending",
    label: "Pending",
    description: "Awaiting the next step or required action.",
    icon: MailClock,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "failed",
    label: "Failed",
    description: "Could not be delivered or processed successfully.",
    icon: MailX,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
]
