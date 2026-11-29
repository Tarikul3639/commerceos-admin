"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, RefreshCw, Wallet } from "lucide-react"

import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ErrorState } from "@/components/shared/error-state"
import { PageLoader } from "@/components/shared/page-loader"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Permission } from "@/config/permissions.config"
import { usePermission } from "@/hooks/use-permission"
import { cn } from "@/lib/utils"
import {
  useGetGatewayBalanceDetailsQuery,
  useRefreshGatewayBalanceMutation,
} from "../../api/gateway-balances.api"
import { formatGatewayAmount } from "../../types/gateway-balance.types"
import { gatewayBalanceHistoryColumns } from "./gateway-balance-history-columns"
import { getGatewayPresentation } from "../shared/gateway-provider-presentation"

interface GatewayBalanceDetailsContentProps {
  gatewayId: string
}

const statusLabels = {
  CONNECTED: "Connected",
  DISABLED: "Disabled",
  UNSUPPORTED: "Balance API unavailable",
  ERROR: "Sync failed",
} as const

export function GatewayBalanceDetailsContent({
  gatewayId,
}: GatewayBalanceDetailsContentProps) {
  const canRead = usePermission().has(Permission.SETTING_READ)
  const [refreshGatewayBalance, { isLoading: isRefreshing }] =
    useRefreshGatewayBalanceMutation()
  const [historySearch, setHistorySearch] = useState("")
  const {
    data: gateway,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetGatewayBalanceDetailsQuery(gatewayId, { skip: !canRead })

  if (!canRead) return <PermissionDenied />
  if (isLoading) return <PageLoader />
  if (isError || !gateway) return <ErrorState onRetry={() => void refetch()} />

  const presentation = getGatewayPresentation(gateway.provider)
  const GatewayIcon = presentation.icon
  const GatewayLogo = presentation.logo
  const isConnected = gateway.status === "CONNECTED"
  const gatewayColorClass = isConnected
    ? "text-primary"
    : "text-muted-foreground"
  const gatewayBackgroundClass = isConnected ? "bg-primary/10" : "bg-muted"

  return (
    <PageContainer
      title={gateway.displayName}
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Payments", href: "/dashboard/payments" },
        { label: "Balance", href: "/dashboard/payments/balances" },
        { label: gateway.displayName },
      ]}
      infoContent={
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-sm p-1",
              gatewayBackgroundClass
            )}
          >
            {GatewayLogo ? (
              <GatewayLogo
                className="size-full object-contain"
                aria-label={`${gateway.displayName} logo`}
              />
            ) : (
              <GatewayIcon className={cn("size-5", gatewayColorClass)} />
            )}
          </span>
          <span>{gateway.provider.replaceAll("_", " ")}</span>
          <span>·</span>
          <span>{gateway.mode} mode</span>
          {typeof gateway.livemode === "boolean" && (
            <Badge variant="outline">
              Stripe reports {gateway.livemode ? "Live" : "Test"} data
            </Badge>
          )}
          <Badge
            variant={gateway.status === "ERROR" ? "destructive" : "secondary"}
          >
            {statusLabels[gateway.status]}
          </Badge>
        </div>
      }
      pageHeaderAction={
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/payments/balances">
              <ArrowLeft />
              Back to Balance
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void refreshGatewayBalance(gatewayId)}
            disabled={isFetching || isRefreshing}
          >
            <RefreshCw
              className={cn((isFetching || isRefreshing) && "animate-spin")}
            />
            Refresh
          </Button>
        </div>
      }
    >
      {gateway.message && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-muted-foreground">
          {gateway.message}
        </div>
      )}

      <section className="space-y-3">
        <div>
          <h2 className="text-sm font-semibold">Current balance</h2>
          <p className="text-xs text-muted-foreground">
            Values are reported by the gateway and grouped by currency.
          </p>
        </div>

        {gateway.currencies.length === 0 ? (
          <Card>
            <CardContent className="flex min-h-36 items-center gap-3 text-sm text-muted-foreground">
              <Wallet className="size-5" />
              No balance breakdown is available for this gateway.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {gateway.currencies.map((currency) => (
              <Card
                key={currency.currency}
                className={cn(
                  "overflow-hidden border-primary/20 bg-linear-to-br from-primary/12 via-chart-1/8 to-card",
                  !isConnected && "border-border from-muted/70 via-muted/30"
                )}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="text-base">
                      {currency.currency}
                    </CardTitle>
                    <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                      {currency.currency}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-lg bg-primary/10 p-3">
                    <p className="text-xs font-medium text-primary/80">
                      Available
                    </p>
                    <p className="mt-1 text-lg font-semibold wrap-break-word text-foreground tabular-nums">
                      {formatGatewayAmount(
                        currency.availableAmount,
                        currency.currency
                      )}
                    </p>
                  </div>
                  <div className="min-w-0 rounded-lg bg-chart-2/10 p-3">
                    <p className="text-xs font-medium text-chart-2">Pending</p>
                    <p className="mt-1 text-lg font-semibold wrap-break-word text-foreground tabular-nums">
                      {formatGatewayAmount(
                        currency.pendingAmount,
                        currency.currency
                      )}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <DataTable
        title="Balance history"
        description="Review previous balance snapshots. New records are created only when you refresh the balance."
        columns={gatewayBalanceHistoryColumns}
        data={gateway.history}
        search={{
          value: historySearch,
          onChange: setHistorySearch,
          placeholder: "Search currency or date...",
        }}
        emptyText="No balance snapshots have been recorded yet."
      />

      <p className="text-xs text-muted-foreground">
        Last successful synchronization:{" "}
        {gateway.lastSyncedAt
          ? new Date(gateway.lastSyncedAt).toLocaleString()
          : "Not synchronized yet"}
      </p>
    </PageContainer>
  )
}
