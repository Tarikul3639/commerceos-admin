import Link from "next/link"
import { ArrowUpRight, Clock3 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { GatewayBalance } from "../../types/gateway-balance.types"
import { formatGatewayAmount } from "../../types/gateway-balance.types"
import { getGatewayPresentation } from "../shared/gateway-provider-presentation"

interface GatewayBalanceCardProps {
  gateway: GatewayBalance
}

const statusLabels = {
  CONNECTED: "Connected",
  DISABLED: "Disabled",
  UNSUPPORTED: "Balance API unavailable",
  ERROR: "Sync failed",
} as const

export function GatewayBalanceCard({ gateway }: GatewayBalanceCardProps) {
  const statusVariant = {
    CONNECTED: "default",
    DISABLED: "secondary",
    UNSUPPORTED: "secondary",
    ERROR: "destructive",
  } as const
  const presentation = getGatewayPresentation(gateway.provider)
  const GatewayIcon = presentation.icon
  const GatewayLogo = presentation.logo
  const isConnected = gateway.status === "CONNECTED"
  const gatewayColorClass = isConnected
    ? "text-primary"
    : "text-muted-foreground"
  const gatewayBackgroundClass = isConnected ? "bg-primary/10" : "bg-muted"

  return (
    <Link
      href={`/dashboard/payments/balances/${gateway.gatewayId}`}
      className="group block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <Card
        className={cn(
          "h-full border-t-2 transition-colors group-hover:border-primary/40",
          isConnected ? "border-t-primary" : "border-t-border"
        )}
      >
        <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-sm p-1.5",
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
            </div>
            <div className="min-w-0 space-y-1">
              <CardTitle className="truncate text-base">
                {gateway.displayName}
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {gateway.provider.replaceAll("_", " ")} · {gateway.mode} mode
              </p>
            </div>
          </div>
          <Badge variant={statusVariant[gateway.status]}>
            {statusLabels[gateway.status]}
          </Badge>
        </CardHeader>

        <CardContent className="space-y-4">
          {gateway.currencies.length > 0 ? (
            <div className="space-y-3">
              {gateway.currencies.map((currency) => (
                <div
                  key={currency.currency}
                  className="grid grid-cols-2 gap-3 rounded-lg bg-muted/40 p-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Available · {currency.currency}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold tabular-nums">
                      {formatGatewayAmount(
                        currency.availableAmount,
                        currency.currency
                      )}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Pending</p>
                    <p className="mt-1 truncate text-sm font-semibold tabular-nums">
                      {formatGatewayAmount(
                        currency.pendingAmount,
                        currency.currency
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-20 items-center gap-3 rounded-lg bg-muted/40 px-3 py-4">
              {GatewayLogo ? (
                <GatewayLogo className="size-5 shrink-0 object-contain" />
              ) : (
                <GatewayIcon
                  className={cn("size-5 shrink-0", gatewayColorClass)}
                />
              )}
              <p className="text-sm text-muted-foreground">
                {gateway.message ??
                  (gateway.status === "UNSUPPORTED"
                    ? "This provider does not expose a balance API."
                    : gateway.status === "DISABLED"
                      ? "Enable this gateway to retrieve its balance."
                      : "No balance data is available yet.")}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t pt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5" />
              {gateway.lastSyncedAt
                ? `Updated ${new Date(gateway.lastSyncedAt).toLocaleString()}`
                : "Not synchronized yet"}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              Details <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
