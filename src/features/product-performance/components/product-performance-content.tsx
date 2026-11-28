"use client"

import { useState } from "react"
import type { PaginationState } from "@tanstack/react-table"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { Permission } from "@/config/permissions.config"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { usePermission } from "@/hooks/use-permission"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ANALYTICS_PERIOD_OPTIONS } from "@/features/analytics/constants/analytics.constants"

import { useGetProductPerformanceQuery } from "../api/product-performance.api"
import type { ProductPerformanceQuery } from "../types/product-performance.types"
import { productPerformanceColumns } from "./product-performance-columns"

export function ProductPerformanceContent() {
  const canRead = usePermission().has(Permission.ANALYTICS_READ)
  const [search, setSearch] = useState("")
  const [period, setPeriod] = useState<ProductPerformanceQuery["period"]>("30d")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20,
  })

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetProductPerformanceQuery(
      {
        period,
        search: search || undefined,
        page: pagination.pageIndex + 1,
        pageSize: pagination.pageSize,
      },
      { skip: !canRead }
    )

  if (!canRead) return <PermissionDenied />

  return (
    <PageContainer
      title="Product Performance"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Product Performance" },
      ]}
      infoContent={
        <p className="text-sm text-muted-foreground">
          Compare current wishlist and cart interest with product orders and
          revenue. Wishlist and cart metrics show current saved items; order
          metrics follow the selected period.
        </p>
      }
    >
      <DataTable
        title="Product insights"
        description="Product-wise wishlist users, cart quantity and order performance."
        data={data?.items ?? []}
        columns={productPerformanceColumns}
        isLoading={isLoading}
        isFetching={isFetching}
        onRefresh={() => void refetch()}
        isError={isError}
        error={error}
        search={{
          value: search,
          onChange: (value) => {
            setSearch(value)
            setPagination((current) => ({ ...current, pageIndex: 0 }))
          },
          placeholder: "Search products...",
        }}
        toolbarFilters={
          <Select
            value={period ?? "30d"}
            onValueChange={(value) => {
              setPeriod(value as ProductPerformanceQuery["period"])
              setPagination((current) => ({ ...current, pageIndex: 0 }))
            }}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              {ANALYTICS_PERIOD_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
        pagination={pagination}
        onPaginationChange={setPagination}
        manualPagination
        totalRows={data?.total ?? 0}
        columnVisibility
        emptyText="No product performance data found."
      />
    </PageContainer>
  )
}
