"use client"

import { useGetStockReservationsSummaryQuery } from "@/features/stock-reservations/api/stock-reservations.api"

import { useState } from "react"
import type { PaginationState } from "@tanstack/react-table"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { summaryMetrics } from "../constants/list-summary.constants"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"
import { useGetStockReservationsQuery } from "../api/stock-reservations.api"
import {
  stockReservationStatuses,
  type StockReservationStatus,
} from "../types/stock-reservation.types"
import { stockReservationColumns } from "./stock-reservations-columns"

export function StockReservationsContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetStockReservationsSummaryQuery()
  const permission = usePermission()
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<StockReservationStatus | undefined>()
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20,
  })

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetStockReservationsQuery(
      {
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        search: search || undefined,
        status,
      },
      { skip: !permission.has(Permission.STOCK_READ) }
    )

  const updateFilter = (update: () => void) => {
    update()
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  }

  return (
    <PageContainer
      access={permission.has(Permission.STOCK_READ)}
      accessFallback={<UnauthorizedContent />}
      title="Stock Reservations"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Inventory", href: "/dashboard/stock" },
        { label: "Stock Reservations" },
      ]}
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />
      <DataTable
        className="mt-0 w-full max-w-full min-w-0"
        title="Reserved inventory"
        description="Track checkout stock holds, their expiry, linked orders, and released quantities."
        columns={stockReservationColumns}
        data={data?.data ?? []}
        isLoading={isLoading}
        isFetching={isFetching && !isLoading}
        isError={isError}
        error={error}
        emptyText="No stock reservations found."
        search={{
          value: search,
          onChange: (value) => updateFilter(() => setSearch(value)),
          placeholder: "Search product, reservation, customer, or SKU...",
        }}
        onRefresh={() => void refetch()}
        toolbarFilters={
          <Select
            value={status ?? "all"}
            onValueChange={(value) =>
              updateFilter(() =>
                setStatus(
                  value === "all"
                    ? undefined
                    : (value as StockReservationStatus)
                )
              )
            }
          >
            <SelectTrigger
              size="sm"
              className="w-full sm:w-40"
              aria-label="Filter reservation status"
            >
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {stockReservationStatuses.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
        manualPagination
        pagination={pagination}
        onPaginationChange={setPagination}
        totalRows={data?.meta.total ?? 0}
        columnVisibility
      />
    </PageContainer>
  )
}
