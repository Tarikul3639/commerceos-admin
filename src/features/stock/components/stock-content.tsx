"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import type { PaginationState } from "@tanstack/react-table"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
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
import { useGetStockSummaryQuery, useGetStocksQuery } from "../api/stock.api"
import { summaryMetrics } from "../constants/list-summary.constants"
import { columns } from "./stock-columns"

export function StockContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetStockSummaryQuery()
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") ?? ""
  const permission = usePermission()
  const canReadStock = permission.has(Permission.STOCK_READ)

  return (
    <PageContainer
      access={canReadStock}
      accessFallback={<UnauthorizedContent />}
      title="Stock"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Stock" },
      ]}
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />

      <StockTable
        key={initialSearch}
        initialSearch={initialSearch}
        canReadStock={canReadStock}
      />
    </PageContainer>
  )
}

type StockTableProps = {
  initialSearch: string
  canReadStock: boolean
}

function StockTable({ initialSearch, canReadStock }: StockTableProps) {
  const [search, setSearch] = useState(initialSearch)
  const [lowStock, setLowStock] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetStocksQuery(
      {
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        search: search || undefined,
        lowStock: lowStock || undefined,
      },
      { skip: !canReadStock }
    )

  const resetPage = () =>
    setPagination((current) => ({ ...current, pageIndex: 0 }))

  return (
    <DataTable
      title="Stock levels"
      description="Review current product quantities and record stock adjustments."
      data={data?.data ?? []}
      columns={columns}
      isLoading={isLoading}
      isFetching={isFetching}
      onRefresh={() => void refetch()}
      isError={isError}
      error={error}
      search={{
        value: search,
        onChange: (value) => {
          setSearch(value)
          resetPage()
        },
        placeholder: "Search products or SKU...",
      }}
      toolbarFilters={
        <Select
          value={lowStock ? "low" : "all"}
          onValueChange={(value) => {
            setLowStock(value === "low")
            resetPage()
          }}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Stock level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All stock</SelectItem>
            <SelectItem value="low">Low stock (≤ 5)</SelectItem>
          </SelectContent>
        </Select>
      }
      columnVisibility
      pagination={pagination}
      onPaginationChange={setPagination}
      manualPagination
      totalRows={data?.meta.total ?? 0}
      emptyText="No stock records found."
    />
  )
}
