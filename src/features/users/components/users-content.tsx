"use client"

import { useGetUsersSummaryQuery } from "@/features/users/api/user.api"

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs"

import type { PaginationState } from "@tanstack/react-table"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { summaryMetrics } from "../constants/list-summary.constants"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"

import { useGetUsersQuery } from "../api/user.api"
import type {
  UserQueryParams,
  UserStatus,
  UserSortBy,
  SortOrder,
} from "../types/user.types"

import { CreateUserDialog } from "./create-user-dialog"
import { columns } from "./user-columns"

export function UsersContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetUsersSummaryQuery()
  const { has } = usePermission()
  const canRead = has(Permission.USER_READ)
  const canCreate = has(Permission.USER_CREATE)
  const [query, setQuery] = useQueryStates({
    page: parseAsInteger.withDefault(1),
    limit: parseAsInteger.withDefault(10),

    search: parseAsString.withDefault(""),

    status: parseAsString,
    sortBy: parseAsString,
    sortOrder: parseAsString,
  })

  const params: UserQueryParams = {
    page: query.page,
    limit: query.limit,

    ...(query.search && {
      search: query.search,
    }),

    ...(query.status && {
      status: query.status as UserStatus,
    }),

    ...(query.sortBy && {
      sortBy: query.sortBy as UserSortBy,
    }),

    ...(query.sortOrder && {
      sortOrder: query.sortOrder as SortOrder,
    }),
  }

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetUsersQuery(params, {
      skip: !canRead,
    })

  const users = data?.data ?? []
  const meta = data?.meta

  const pagination: PaginationState = {
    pageIndex: query.page - 1,
    pageSize: query.limit,
  }

  const handlePaginationChange = (
    updater: PaginationState | ((prev: PaginationState) => PaginationState)
  ) => {
    const nextPagination =
      typeof updater === "function" ? updater(pagination) : updater

    setQuery({
      page: nextPagination.pageIndex + 1,
      limit: nextPagination.pageSize,
    })
  }

  if (!canRead) return <PermissionDenied />

  return (
    <PageContainer
      title="Users"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Users" },
      ]}
      pageHeaderAction={canCreate ? <CreateUserDialog /> : null}
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />
      <DataTable
        columns={columns}
        data={users}
        title="Users"
        description="List of all users"
        isLoading={isLoading}
        isFetching={isFetching && !isLoading}
        onRefresh={() => void refetch()}
        isError={isError}
        error={error}
        columnVisibility
        initialColumnVisibility={{
          last_login: false,
          created_at: false,
        }}
        emptyText="No users found"
        manualPagination
        pagination={pagination}
        onPaginationChange={handlePaginationChange}
        totalRows={meta?.total ?? 0}
        search={{
          value: query.search,
          onChange: (value) => setQuery({ search: value, page: 1 }),
          placeholder: "Search users...",
        }}
      />
    </PageContainer>
  )
}
