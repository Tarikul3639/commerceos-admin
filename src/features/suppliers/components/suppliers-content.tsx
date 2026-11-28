"use client"

import { useGetSuppliersSummaryQuery } from "@/features/suppliers/api/supplier.api"

import { useState } from "react"
import { Plus } from "lucide-react"
import type { PaginationState } from "@tanstack/react-table"
import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { summaryMetrics } from "../constants/list-summary.constants"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { useGetSuppliersQuery } from "../api/supplier.api"
import { columns } from "./suppliers-columns"
import { SupplierDialog } from "./supplier-dialog"

export function SuppliersContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetSuppliersSummaryQuery()
  const [search, setSearch] = useState("")
  const [active, setActive] = useState("all")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const [createOpen, setCreateOpen] = useState(false)
  const permission = usePermission()
  const canRead = permission.has(Permission.SUPPLIER_READ)
  const canCreate = permission.has(Permission.SUPPLIER_CREATE)
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetSuppliersQuery(
      {
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        search: search || undefined,
        isActive: active === "all" ? undefined : active === "active",
      },
      { skip: !canRead }
    )
  return (
    <PageContainer
      access={canRead}
      accessFallback={<UnauthorizedContent />}
      title="Suppliers"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Suppliers" },
      ]}
      pageHeaderAction={
        canCreate && (
          <Button
            onClick={() => setCreateOpen(true)}
            disabled={isLoading || isFetching}
          >
            <Plus />
            Create
          </Button>
        )
      }
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />

      <DataTable
        title="Suppliers"
        description="Manage supplier contact information."
        data={data?.data ?? []}
        columns={columns}
        isLoading={isLoading}
        isFetching={isFetching}
        onRefresh={() => void refetch()}
        isError={isError}
        error={error}
        pagination={pagination}
        onPaginationChange={setPagination}
        search={{
          value: search,
          onChange: (value) => {
            setSearch(value)
            setPagination((state) => ({ ...state, pageIndex: 0 }))
          },
          placeholder: "Search suppliers...",
        }}
        toolbarFilters={
          <Select
            value={active}
            onValueChange={(value) => {
              setActive(value)
              setPagination((state) => ({ ...state, pageIndex: 0 }))
            }}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        }
        manualPagination
        columnVisibility
        totalRows={data?.meta.total ?? 0}
      />
      {canCreate && (
        <SupplierDialog open={createOpen} onOpenChange={setCreateOpen} />
      )}
    </PageContainer>
  )
}
