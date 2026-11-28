"use client"

import { useGetProductsSummaryQuery } from "@/features/products/api/product.api"

import { useState } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import type { PaginationState } from "@tanstack/react-table"

import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { summaryMetrics } from "../../constants/list-summary.constants"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"
import { DataTable } from "@/components/data-table"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { useGetProductsQuery } from "../../api/product.api"
import type { ProductStatus } from "../../types/product.types"
import { columns } from "./products-columns"

export function ProductsContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetProductsSummaryQuery()
  const { has } = usePermission()
  const canRead = has(Permission.PRODUCT_READ)
  const canCreate = has(Permission.PRODUCT_CREATE)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<ProductStatus | undefined>()
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetProductsQuery(
      {
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        search,
        status,
      },
      { skip: !canRead }
    )

  if (!canRead) return <PermissionDenied />

  const handleStatusFilter = (value: string) => {
    setStatus(value === "all" ? undefined : (value as ProductStatus))
    setPagination((previous) => ({
      ...previous,
      pageIndex: 0,
    }))
  }

  return (
    <PageContainer
      title="Products"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Products" },
      ]}
      pageHeaderAction={
        canCreate ? (
          <Button asChild>
            <Link href="/dashboard/products/create">
              <Plus />
              Create
            </Link>
          </Button>
        ) : null
      }
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />
      <DataTable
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
            setPagination((previous) => ({
              ...previous,
              pageIndex: 0,
            }))
          },
          placeholder: "Search products...",
        }}
        toolbarFilters={
          <Select value={status ?? "all"} onValueChange={handleStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>

            <SelectContent className="p-1">
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="DRAFT">Draft</SelectItem>
              <SelectItem value="PROPOSED">Proposed</SelectItem>
              <SelectItem value="PUBLISHED">Published</SelectItem>
              <SelectItem value="REJECTED">Rejected</SelectItem>
            </SelectContent>
          </Select>
        }
        pagination={pagination}
        onPaginationChange={setPagination}
        totalRows={data?.meta.total ?? 0}
        columnVisibility
        initialColumnVisibility={{
          description: false,
          createdAt: false,
          updatedAt: false,
        }}
        emptyText="No products found."
      />
    </PageContainer>
  )
}
