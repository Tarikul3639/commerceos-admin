"use client"

import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  MailCheck,
  ShoppingCart,
  Wallet,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

import type { CheckoutSummary as CheckoutSummaryData } from "../types/checkout.types"

interface CheckoutSummaryProps {
  data?: CheckoutSummaryData
  isLoading: boolean
}

function formatMoney(amount: string, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Number(amount))
}

/** Displays checkout recovery metrics using the shared settings-card visual style. */
export function CheckoutSummary({ data, isLoading }: CheckoutSummaryProps) {
  const metrics = [
    {
      label: "Total abandoned",
      value: data?.total,
      description: "Expired and cancelled attempts",
      icon: ShoppingCart,
      tone: "bg-muted text-muted-foreground",
    },
    {
      label: "Expired",
      value: data?.expired,
      description: "Payment window elapsed",
      icon: Clock3,
      tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      label: "Cancelled",
      value: data?.cancelled,
      description: "Customer-cancelled attempts",
      icon: AlertCircle,
      tone: "bg-muted text-muted-foreground",
    },
    {
      label: "Recovery emails sent",
      value: data?.recoverySent,
      description: "One-time recovery messages",
      icon: MailCheck,
      tone: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Awaiting recovery",
      value: data?.recoveryPending,
      description: "No recovery email sent yet",
      icon: CheckCircle2,
      tone: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
  ]

  return (
    <div className="space-y-3 sm:space-y-4">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {metrics.map((metric) => {
          const Icon = metric.icon

          return (
            <Card key={metric.label} className="min-w-0 gap-0 p-1! shadow-sm">
              <CardContent className="min-w-0 gap-0 p-3 sm:p-4">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg sm:size-8",
                      metric.tone
                    )}
                  >
                    <Icon className="size-3.5 sm:size-4" />
                  </span>

                  <dt className="truncate text-xs font-medium text-muted-foreground sm:text-sm">
                    {metric.label}
                  </dt>
                </div>

                <dd className="mt-3 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
                  {isLoading ? (
                    <Skeleton className="h-7 w-20" />
                  ) : (
                    (metric.value ?? 0).toLocaleString()
                  )}
                </dd>

                <p className="mt-1 truncate text-[11px] text-muted-foreground sm:text-xs">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </dl>

      <Card className="gap-0 p-1! shadow-sm">
        <CardContent className="flex-row items-center justify-between gap-3 p-3 sm:p-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground sm:size-9">
              <Wallet className="size-4 sm:size-[18px]" />
            </span>

            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                Abandoned checkout value
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">
                Combined value of expired and cancelled checkout snapshots
              </p>
            </div>
          </div>

          {isLoading ? (
            <Skeleton className="h-7 w-24 shrink-0 sm:w-32" />
          ) : (
            <p className="shrink-0 text-base font-semibold tracking-tight tabular-nums sm:text-xl">
              {formatMoney(
                data?.abandonedValue ?? "0",
                data?.currency ?? "BDT"
              )}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
