"use client"

import { Badge } from "@/components/ui/badge"

export type PaymentStatus =
  "PENDING" | "PAID" | "FAILED" | "REFUNDED" | "CANCELLED"

const statusConfig: Record<
  PaymentStatus,
  {
    label: string
    className?: string
    variant: "default" | "secondary" | "destructive" | "outline"
  }
> = {
  PENDING: { label: "Pending", variant: "outline" },
  PAID: {
    label: "Paid",
    variant: "default",
    className:
      "border-transparent bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-500 dark:hover:bg-emerald-500/90",
  },
  FAILED: { label: "Failed", variant: "destructive" },
  REFUNDED: {
    label: "Refunded",
    variant: "secondary",
    className:
      "border-transparent bg-violet-100 text-violet-800 hover:bg-violet-100 dark:bg-violet-950 dark:text-violet-300 dark:hover:bg-violet-950",
  },
  CANCELLED: { label: "Cancelled", variant: "destructive" },
}

export function PaymentStatusBadge({
  status,
  className,
}: {
  status: PaymentStatus | string
  className?: string
}) {
  const config = statusConfig[status as PaymentStatus] ?? {
    label: status.replaceAll("_", " ").toLowerCase(),
    variant: "outline" as const,
  }

  return (
    <Badge
      variant={config.variant}
      className={[config.className, className].filter(Boolean).join(" ")}
    >
      {config.label}
    </Badge>
  )
}
