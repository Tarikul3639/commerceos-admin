"use client"

import { RefreshCw, Wallet } from "lucide-react"

import { PageContainer } from "@/components/layout/page-container"
import { ErrorState } from "@/components/shared/error-state"
import { PermissionDenied } from "@/components/shared/permission-denied"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Permission } from "@/config/permissions.config"
import { usePermission } from "@/hooks/use-permission"
import { cn } from "@/lib/utils"
import { useGetGatewayBalancesQuery } from "../../api/gateway-balances.api"
import { GatewayBalanceCard } from "./gateway-balance-card"

export function GatewayBalancesContent() {
  const canRead = usePermission().has(Permission.SETTING_READ)
  const {
    data: gateways = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetGatewayBalancesQuery(undefined, {
    skip: !canRead,
    refetchOnMountOrArgChange: true,
  })

  if (!canRead) return <PermissionDenied />

  return (
    <PageContainer
      title="Gateway Balances"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Payments", href: "/dashboard/payments" },
        { label: "Balance" },
      ]}
      infoContent={
        <p className="text-sm text-muted-foreground">
          View available and pending funds reported by each configured payment
          gateway. Balances remain separated by currency.
        </p>
      }
      pageHeaderAction={
        <Button
          variant="outline"
          size="sm"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          <RefreshCw className={cn(isFetching && "animate-spin")} />
          Refresh
        </Button>
      }
    >
      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-64 rounded-xl" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : gateways.length === 0 ? (
        <Card>
          <CardContent className="flex min-h-52 flex-col items-center justify-center gap-3 text-center">
            <Wallet className="size-8 text-muted-foreground" />
            <div className="space-y-1">
              <h2 className="font-medium">No payment gateways configured</h2>
              <p className="text-sm text-muted-foreground">
                Configure a payment gateway in Settings to see its balance here.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {gateways.map((gateway) => (
            <GatewayBalanceCard key={gateway.gatewayId} gateway={gateway} />
          ))}
        </div>
      )}
    </PageContainer>
  )
}
