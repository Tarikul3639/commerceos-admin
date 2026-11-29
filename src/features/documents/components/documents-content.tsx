"use client"

import { useEffect, useState } from "react"
import type { PaginationState } from "@tanstack/react-table"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"
import { useGetDocumentsQuery } from "../api/documents.api"
import { documentColumns } from "./documents-columns"

export function DocumentsContent() {
  const canRead = usePermission().has(Permission.ORDER_READ)
  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim())
      setPagination((current) => ({ ...current, pageIndex: 0 }))
    }, 300)

    return () => clearTimeout(timeout)
  }, [search])

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetDocumentsQuery(
    {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
      search: debouncedSearch || undefined,
    },
    { skip: !canRead }
  )

  return (
    <PageContainer
      access={canRead}
      accessFallback={<UnauthorizedContent />}
      title="Documents"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Documents" },
      ]}
    >
      <DataTable
        title="Generated document history"
        description="Review document status, versions, customer details and generated files."
        columns={documentColumns}
        data={data?.data ?? []}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        onRefresh={() => void refetch()}
        search={{
          value: search,
          onChange: setSearch,
          placeholder: "Search document number, order number or customer...",
        }}
        toolbarActions={
          <span className="px-1 text-xs text-muted-foreground">
            {data?.meta.total ?? 0} documents
          </span>
        }
        pagination={pagination}
        onPaginationChange={setPagination}
        manualPagination
        totalRows={data?.meta.total ?? 0}
        emptyText="No documents match your search."
      />
    </PageContainer>
  )
}
