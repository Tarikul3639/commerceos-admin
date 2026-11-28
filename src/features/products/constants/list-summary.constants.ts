import {
  Package,
  PackageCheck,
  FilePenLine,
  ClipboardList,
  Star,
  PackageMinus,
  PackageX,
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
    label: "Total Products",
    description: "All products registered in the product catalog.",
    icon: Package,
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    key: "published",
    label: "Published",
    description: "Live and visible to customers in the storefront.",
    icon: PackageCheck,
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    key: "draft",
    label: "Draft",
    description: "Saved but not yet published to the storefront.",
    icon: FilePenLine,
    className: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "proposed",
    label: "Proposed",
    description: "Submitted for review before publication.",
    icon: ClipboardList,
    className: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "featured",
    label: "Featured",
    description: "Highlighted for prominent placement in the storefront.",
    icon: Star,
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "lowStock",
    label: "Low Stock",
    description: "Quantity is at or below the configured low-stock threshold.",
    icon: PackageMinus,
    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  {
    key: "outOfStock",
    label: "Out of Stock",
    description: "No inventory is currently available.",
    icon: PackageX,
    className: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
]
