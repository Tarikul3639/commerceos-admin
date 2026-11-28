"use client"

import { useState } from "react"
import type { PaginationState } from "@tanstack/react-table"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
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

import { useGetAbandonedCheckoutsQuery } from "../api/checkouts.api"
import type { CheckoutStatus } from "../types/checkout.types"
import { checkoutColumns } from "./checkouts-columns"

/** Searchable, permission-gated operations view for abandoned checkout recovery. */
export function CheckoutsContent() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<CheckoutStatus | "ALL">("ALL")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })
  const permission = usePermission()
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetAbandonedCheckoutsQuery(
      {
        page: pagination.pageIndex + 1,
        limit: pagination.pageSize,
        search: search || undefined,
        status: status === "ALL" ? undefined : status,
      },
      { skip: !permission.has(Permission.ORDER_READ) }
    )

  const resetPage = () =>
    setPagination((current) => ({ ...current, pageIndex: 0 }))

  return (
    <PageContainer
      access={permission.has(Permission.ORDER_READ)}
      accessFallback={<UnauthorizedContent />}
      title="Abandoned Checkouts"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Sales" },
        { label: "Abandoned Checkouts" },
      ]}
      infoContent={
        <p className="text-sm text-muted-foreground">
          Online checkout attempts that expired or were cancelled are listed
          separately from real Orders. Review the snapshot and send a one-time
          recovery email when appropriate.
        </p>
      }
    >
      <DataTable
        title="Abandoned checkout attempts"
        description="Expired and cancelled attempts, newest first."
        columns={checkoutColumns}
        data={data?.data ?? []}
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
          placeholder: "Search customer, email or checkout ID...",
        }}
        toolbarFilters={
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value as CheckoutStatus | "ALL")
              resetPage()
            }}
          >
            <SelectTrigger className="w-[170px]">
              <SelectValue placeholder="Checkout status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All abandoned</SelectItem>
              <SelectItem value="EXPIRED">Expired</SelectItem>
              <SelectItem value="CANCELLED">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        }
        pagination={pagination}
        onPaginationChange={setPagination}
        manualPagination
        totalRows={data?.meta.total ?? 0}
        emptyText="No abandoned checkout attempts found."
      />
    </PageContainer>
  )
}
