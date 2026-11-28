"use client"

import { useGetPermissionsSummaryQuery } from "@/features/permissions/api/permissions.api"

import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { summaryMetrics } from "../constants/list-summary.constants"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { Permission } from "@/config/permissions.config"
import { usePermission } from "@/hooks/use-permission"
import { DataTable } from "@/components/data-table"
import { useGetRolesPermissionsQuery } from "../api/permissions.api"
import { columns } from "./permissions-columns"

export function PermissionsContent() {
  const { data: summaryData, isLoading: summaryLoading } =
    useGetPermissionsSummaryQuery()
  const canRead = usePermission().has(Permission.PERMISSION_READ)
  const {
    data: rolesPermissions,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetRolesPermissionsQuery(undefined, { skip: !canRead })

  if (!canRead) return <PermissionDenied />

  return (
    <PageContainer
      title="Permissions"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Permissions" },
      ]}
    >
      <ListSummary
        metrics={summaryMetrics}
        data={summaryData}
        isLoading={summaryLoading}
      />

      <DataTable
        title="Roles Permissions"
        description="Manage permissions for different roles."
        columns={columns}
        data={rolesPermissions || []}
        isLoading={isLoading || isFetching}
        isError={isError}
        isFetching={isFetching}
        onRefresh={() => void refetch()}
        error={error}
        showPagination={false}
      />
    </PageContainer>
  )
}
