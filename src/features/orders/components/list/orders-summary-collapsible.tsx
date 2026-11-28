"use client"

import { ChevronDown } from "lucide-react"

import { ListSummary } from "@/components/shared/list-summary"
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

import type { OrdersSummary } from "../../types/order.types"
import type { summaryMetrics } from "../../constants/list-summary.constants"

interface OrdersSummaryCollapsibleProps {
  data?: OrdersSummary
  isLoading: boolean
  metrics: typeof summaryMetrics
}

export function OrdersSummaryCollapsible({
  data,
  isLoading,
  metrics,
}: OrdersSummaryCollapsibleProps) {
  return (
    <Collapsible className="rounded-sm border bg-card">
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold sm:text-base">
            Order Status Summary
          </h2>
          <p className="text-xs text-muted-foreground">
            Overview of all orders and their current statuses
          </p>
        </div>
        <CollapsibleTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="shrink-0"
          >
            View summary
            <ChevronDown className="size-4 transition-transform duration-200 [[data-state=open]_&]:rotate-180" />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="border-t px-3 py-3 sm:px-4">
        <ListSummary metrics={metrics} data={data} isLoading={isLoading} />
      </CollapsibleContent>
    </Collapsible>
  )
}