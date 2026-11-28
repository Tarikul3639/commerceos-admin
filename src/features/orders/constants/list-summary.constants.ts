import {
  ShoppingBag,
  Clock,
  PackageCheck,
  Truck,
  Ban,
  Banknote,
  CalendarDays,
  CalendarRange,
  Wallet,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface SummaryMetric {
  key: string
  label: string
  description: string
  icon: LucideIcon
  className: string
  valuePrefix?: string
  maximumFractionDigits?: number
}

export const periodSummaryMetrics: SummaryMetric[] = [
  {
    key: "todayOrders",
    label: "Today's Orders",
    description: "Orders created today.",
    icon: CalendarDays,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "todayOrderValue",
    label: "Today's Order Value",
    description: "Combined value of orders created today.",
    icon: Wallet,
    className: "bg-green-500/10 text-green-600 dark:text-green-400",
    valuePrefix: "৳",
    maximumFractionDigits: 0,
  },
  {
    key: "monthOrders",
    label: "This Month's Orders",
    description: "Orders created during the current month.",
    icon: CalendarRange,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "monthOrderValue",
    label: "This Month's Order Value",
    description: "Combined value of orders created this month.",
    icon: ShoppingBag,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    valuePrefix: "৳",
    maximumFractionDigits: 0,
  },
]

export const summaryMetrics: SummaryMetric[] = [
  {
    key: "total",
    label: "Total Orders",
    description: "All customer orders across every order status.",
    icon: ShoppingBag,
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
    key: "processing",
    label: "Processing",
    description: "Currently being prepared or processed.",
    icon: PackageCheck,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "shipped",
    label: "Shipped",
    description: "Dispatched and on the way to the customer.",
    icon: Truck,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "delivered",
    label: "Delivered",
    description: "Successfully delivered to the customer.",
    icon: PackageCheck,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "cancelled",
    label: "Cancelled",
    description: "Cancelled before completion.",
    icon: Ban,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  {
    key: "totalOrderValue",
    label: "Total Order Value",
    description: "Combined monetary value of all customer orders.",
    icon: Banknote,
    className: "bg-green-500/10 text-green-600 dark:text-green-400",
    valuePrefix: "৳",
    maximumFractionDigits: 0,
  },
]
