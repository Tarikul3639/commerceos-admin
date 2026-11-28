"use client"

import { type LucideIcon } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

interface SummaryMetric {
  key: string
  label: string
  description: string
  icon: LucideIcon
  className: string
  valuePrefix?: string
  maximumFractionDigits?: number
}

interface ListSummaryProps {
  metrics: SummaryMetric[]
  data?: Record<string, number | string>
  isLoading: boolean
}

export function ListSummary({ metrics, data, isLoading }: ListSummaryProps) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon
        const rawValue = data?.[metric.key] ?? 0
        const numericValue =
          typeof rawValue === "number" ? rawValue : Number(rawValue)
        const value = Number.isFinite(numericValue)
          ? numericValue.toLocaleString("en-BD", {
              maximumFractionDigits: metric.maximumFractionDigits,
            })
          : String(rawValue)

        return (
          <Card key={metric.key} className="min-w-0 gap-0 p-1! shadow-sm">
            <CardContent className="min-w-0 gap-0 p-3 sm:p-4">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-lg sm:size-8",
                    metric.className
                  )}
                >
                  <Icon className="size-3.5 sm:size-4" />
                </span>
                <dt className="truncate text-xs font-medium text-muted-foreground sm:text-sm">
                  {metric.label}
                </dt>
              </div>

              <dd className="mt-3 flex min-w-0 items-center gap-1 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">
                {isLoading ? (
                  <Skeleton className="h-7 w-20" />
                ) : (
                  <>
                    {metric.valuePrefix && (
                      <span className="shrink-0 text-muted-foreground">
                        {metric.valuePrefix}
                      </span>
                    )}
                    <span className="truncate">{value}</span>
                  </>
                )}
              </dd>
              <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                {metric.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </dl>
  )
}
