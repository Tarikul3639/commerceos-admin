"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useParams } from "next/navigation"

import { PageContainer } from "@/components/layout/page-container"
import { Button } from "@/components/ui/button"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"

import { useGetOrderReturnQuery } from "../api/returns.api"
import { ReturnActions } from "./return-actions"
import { ReturnDetailsHeader } from "./return-details-header"
import { ReturnDocument } from "./return-document"
import { ReturnItems } from "./return-items"
import { ReturnOrderInformation } from "./return-order-information"
import { ReturnSidebar } from "./return-sidebar"

// Composes return review/actions with the printable return-slip workflow.
export function ReturnDetailsContent() {
  const params = useParams<{ id: string }>()
  const permission = usePermission()
  const canRead = permission.has(Permission.ORDER_READ)
  const canUpdate = permission.has(Permission.ORDER_UPDATE)
  const {
    currentData: data,
    isLoading,
    isError,
  } = useGetOrderReturnQuery(params.id, { skip: !canRead })

  return (
    <PageContainer
      access={canRead}
      accessFallback={<UnauthorizedContent />}
      title={data?.returnNo ?? "Return details"}
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Returns", href: "/dashboard/returns" },
        { label: data?.returnNo ?? "Details" },
      ]}
      pageHeaderAction={
        <Button asChild variant="outline" size="sm" title="Back to returns">
          <Link href="/dashboard/returns">
            <ArrowLeft className="size-4" />
            Back to returns
          </Link>
        </Button>
      }
    >
      {isLoading ? (
        <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          Loading return details...
        </div>
      ) : isError || !data ? (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-6 text-sm text-destructive">
          Unable to load this return. It may have been removed or you may not
          have permission to view it.
        </div>
      ) : (
        <div className="space-y-6">
          <ReturnDetailsHeader data={data} />
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 space-y-6">
              <ReturnItems items={data.items} />
              <ReturnOrderInformation data={data} />
              <ReturnActions data={data} canUpdate={canUpdate} />
              <ReturnDocument
                orderId={data.order.id}
                returnId={data.id}
                canUpdate={canUpdate}
              />
            </div>
            <ReturnSidebar data={data} />
          </div>
        </div>
      )}
    </PageContainer>
  )
}
