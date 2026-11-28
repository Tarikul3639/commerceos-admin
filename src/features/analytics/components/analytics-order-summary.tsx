"use client"

import {
  Ban,
  PackageCheck,
  ShoppingBag,
  ChartNoAxesCombined,
  TrendingUp,
  Wallet,
} from "lucide-react"

import { TakaIcon } from "@/components/icons/taka-icon"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

import type { OrderSummary } from "../types/analytics.types"

interface AnalyticsOrderSummaryProps {
  orders?: OrderSummary
  isLoading: boolean
}

const metrics = [
  {
    key: "totalOrders",
    label: "Total Orders",
    icon: ShoppingBag,
    format: "number",
  },
  {
    key: "totalOrderValue",
    label: "Order Value",
    icon: Wallet,
    format: "money",
  },
  {
    key: "averageOrderValue",
    label: "Average Order Value",
    icon: ChartNoAxesCombined,
    format: "money",
  },
  {
    key: "deliveredOrders",
    label: "Delivered",
    icon: PackageCheck,
    format: "number",
  },
  {
    key: "cancelledOrders",
    label: "Cancelled",
    icon: Ban,
    format: "number",
  },
] as const

export function AnalyticsOrderSummary({
  orders,
  isLoading,
}: AnalyticsOrderSummaryProps) {
  const growth = orders?.orderGrowth ?? 0
  const positive = growth >= 0

  return (
    <div className="space-y-2">
      <div>
        <h2 className="text-sm font-semibold sm:text-base">Order Overview</h2>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Order performance for the selected analytics period
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const rawValue = orders?.[metric.key]
          const value =
            metric.format === "money"
              ? formatAmount(rawValue as string | undefined)
              : formatNumber(rawValue as number | undefined)

          return (
            <Card key={metric.key} className="min-w-0 gap-0 py-0">
              <CardContent className="min-w-0 p-3 sm:p-4">
                <div className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <Icon className="size-4 shrink-0" />
                  <p className="truncate text-xs sm:text-sm">{metric.label}</p>
                </div>
                {isLoading ? (
                  <Skeleton className="mt-3 h-7 w-24" />
                ) : (
                  <div className="mt-3 flex min-w-0 items-center gap-1">
                    {metric.format === "money" && (
                      <TakaIcon className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <p className="truncate text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
                      {value}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}

        <Card className="min-w-0 gap-0 py-0">
          <CardContent className="min-w-0 p-3 sm:p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="size-4 shrink-0" />
              <p className="truncate text-xs sm:text-sm">Order Growth</p>
            </div>
            {isLoading ? (
              <Skeleton className="mt-3 h-7 w-24" />
            ) : (
              <p
                className={cn(
                  "mt-3 truncate text-xl font-semibold tracking-tight tabular-nums sm:text-2xl",
                  positive ? "text-emerald-600" : "text-red-600"
                )}
              >
                {positive ? "+" : ""}
                {growth.toFixed(1)}%
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function formatAmount(value?: string) {
  const amount = Number(value ?? 0)
  return Number.isFinite(amount)
    ? amount.toLocaleString("en-BD", { maximumFractionDigits: 0 })
    : "0"
}

function formatNumber(value?: number) {
  return (value ?? 0).toLocaleString("en-BD")
}
