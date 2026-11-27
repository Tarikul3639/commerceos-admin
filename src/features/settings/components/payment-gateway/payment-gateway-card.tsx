import { Loader2, SquarePen } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

import type { PaymentGateway } from "../../types/payment-gateway.types"
import { modeMeta, providerMeta } from "./payment-gateway-meta"

interface PaymentGatewayCardProps {
  config: PaymentGateway
  onEdit: () => void
  onToggle: () => void
  isUpdating: boolean
  canUpdate: boolean
}

export function PaymentGatewayCard({
  config,
  onEdit,
  onToggle,
  isUpdating,
  canUpdate,
}: PaymentGatewayCardProps) {
  const meta = providerMeta[config.provider]
  const Icon = meta.icon
  const isLive = config.mode === "LIVE"

  return (
    <Card
      className={cn(
        "gap-0 overflow-hidden border py-0 shadow-sm transition-colors",
        config.isEnabled ? meta.cardBgClass : "opacity-70"
      )}
    >
      <CardContent className="flex flex-row items-start gap-4 p-5">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-sm",
            meta.iconBgClass
          )}
        >
          {meta.logo ? (
            <span className="flex size-full items-center justify-center gap-0.5">
              <meta.logo
                className="size-full"
                aria-label={`${meta.label} logo`}
              />
            </span>
          ) : (
            <Icon className={cn("size-6", meta.iconClass)} />
          )}
        </span>

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-base leading-6 font-semibold">
            {config.displayName}
          </h3>

          <p className="truncate text-sm text-muted-foreground">
            {meta.label}
          </p>
          {!meta.isImplemented && (
            <Badge variant="outline" className="mt-2 text-[10px]">
              Checkout integration coming soon
            </Badge>
          )}
        </div>

        <Badge
          variant={config.isEnabled ? "default" : "secondary"}
          className="shrink-0"
        >
          {config.isEnabled ? "Enabled" : "Disabled"}
        </Badge>
      </CardContent>

      <div className="flex flex-wrap items-center gap-2 px-5 pb-5">
        {config.provider === "MANUAL" ? (
          <>
            <Badge variant="outline">Offline payment</Badge>
            <span className="text-sm text-muted-foreground">
              Collect cash on delivery
            </span>
          </>
        ) : (
          <>
            <Badge variant="outline" className="gap-1.5">
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  isLive ? "bg-emerald-500" : "bg-amber-500"
                )}
              />
              {modeMeta[config.mode].label}
            </Badge>

            <span className="text-sm text-muted-foreground">
              {modeMeta[config.mode].description}
            </span>
          </>
        )}
      </div>

      {canUpdate && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3">
          <Label
            htmlFor={`gateway-${config.id}`}
            className="flex cursor-pointer items-center gap-2.5 text-xs text-muted-foreground"
          >
            <Switch
              id={`gateway-${config.id}`}
              checked={config.isEnabled}
              onCheckedChange={onToggle}
              disabled={isUpdating}
              aria-label={`Toggle ${config.displayName}`}
            />

            {isUpdating ? (
              <span className="flex items-center gap-1.5">
                <Loader2 className="size-4 animate-spin" />
                Saving…
              </span>
            ) : (
              "Available at checkout"
            )}
          </Label>

          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={onEdit}
            disabled={isUpdating}
          >
            <SquarePen className="size-4" />
            Update
          </Button>
        </div>
      )}
    </Card>
  )
}
