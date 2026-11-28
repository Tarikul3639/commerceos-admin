"use client"

import { useGetCategoriesSummaryQuery } from "@/features/categories/api/categories.api"

import { useState } from "react"
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"

import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { summaryMetrics } from "../constants/list-summary.constants"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"
import { CreateCategoryDialog } from "./create-category-dialog"
import { DataTable } from "@/components/data-table"
import { PaginationState } from "@tanstack/react-table"
import { columns } from "./categories-columns"
import { useGetCategoriesQuery } from "../api/categories.api"

export function CategoriesContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetCategoriesSummaryQuery()
  const { has } = usePermission()
  const canRead = has(Permission.CATEGORY_READ)
  const canCreate = has(Permission.CATEGORY_CREATE)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [params, setParams] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    limit: parseAsInteger.withDefault(10),
    search: parseAsString.withDefault(""),
  })

  // Convert URL pagination values to TanStack Table pagination state.
  const pagination: PaginationState = {
    pageIndex: params.page - 1,
    pageSize: params.limit,
  }

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetCategoriesQuery(params, {
      skip: !canRead,
    })
  const categoriesData = data?.data ?? []
  const paginatedMeta = data?.meta ?? { total: 0, page: 1, limit: 10 }

  if (!canRead) return <PermissionDenied />

  return (
    <PageContainer
      title="Categories"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Categories" },
      ]}
      pageHeaderAction={
        canCreate ? (
          <CreateCategoryDialog
            open={isCreateDialogOpen}
            onOpenChange={setIsCreateDialogOpen}
          />
        ) : null
      }
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />

      <DataTable
        title="Categories"
        description="Manage your product categories."
        columns={columns}
        data={categoriesData}
        isLoading={isLoading}
        isFetching={isFetching}
        onRefresh={() => void refetch()}
        isError={isError}
        error={error}
        columnVisibility={true}

        // Pass the current search state and a handler to update it.
        search={{
          value: params.search,
          onChange: (search) => {
            setParams({
              search,
              page: 1, // Reset to first page when search changes
            })
          },
        }}

        // Pass the current pagination state and a handler to update it.
        pagination={pagination}
        onPaginationChange={(
          updater: PaginationState | ((old: PaginationState) => PaginationState)
        ) => {
          const newPagination =
            typeof updater === "function" ? updater(pagination) : updater

          setParams({
            page: newPagination.pageIndex + 1,
            limit: newPagination.pageSize,
          })
        }}
        totalRows={paginatedMeta.total}
      />
    </PageContainer>
  )
}
