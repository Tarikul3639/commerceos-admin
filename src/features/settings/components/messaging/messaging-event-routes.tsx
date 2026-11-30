import { Mail, MessageCircle } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

import type {
  MessagingEventRoute,
  CustomerDeliveryChannel,
} from "../../types/messaging-settings.types"

interface MessagingEventRoutesProps {
  routes: MessagingEventRoute[]
  isLoading: boolean
  isFetching: boolean
  error: unknown
  isSaving: boolean
  canUpdate: boolean
  globallyEnabled?: { email: boolean; whatsapp: boolean }
  onToggle: (
    eventKey: string,
    channel: CustomerDeliveryChannel,
    enabled: boolean
  ) => void
  onRetry: () => void
}

/** Lets administrators select the customer-facing channels for each business event. */
export function MessagingEventRoutes({
  routes,
  isLoading,
  isFetching,
  error,
  isSaving,
  canUpdate,
  globallyEnabled,
  onToggle,
  onRetry,
}: MessagingEventRoutesProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Event notification routing</CardTitle>
        <CardDescription>
          Select one or more channels per event. A channel must also be globally
          enabled and have an active template plus a configured provider
          mapping.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error ? (
          <Alert variant="destructive">
            <AlertTitle>Could not load event routing</AlertTitle>
            <AlertDescription>
              <button type="button" className="underline" onClick={onRetry}>
                Try again
              </button>
            </AlertDescription>
          </Alert>
        ) : isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-16 w-full" />
            ))}
          </div>
        ) : (
          <div
            className={cn(
              "divide-y transition-opacity",
              isFetching && "opacity-70"
            )}
          >
            {routes.map((route) => (
              <div
                key={route.eventKey}
                className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{route.label}</p>
                    <Badge variant="outline" className="text-[10px]">
                      {route.enabledChannels.length} selected
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {route.description}
                  </p>
                  {route.channelReadiness?.WHATSAPP?.ready === false ? (
                    <p
                      className="mt-1 text-xs text-amber-600"
                      title={route.channelReadiness.WHATSAPP.reason}
                    >
                      WhatsApp is listed but cannot be enabled until its Meta
                      template and credentials are configured.
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {route.availableChannels.map((channel) => {
                    const isEmail = channel === "EMAIL"
                    const enabled = route.enabledChannels.includes(channel)
                    const globallyAvailable =
                      globallyEnabled?.[isEmail ? "email" : "whatsapp"] ?? true
                    const readiness = route.channelReadiness?.[channel]
                    const providerReady = readiness?.ready ?? true
                    const Icon = isEmail ? Mail : MessageCircle
                    return (
                      <label
                        key={channel}
                        className="flex items-center gap-2 text-xs"
                      >
                        <Icon className="size-3.5 text-muted-foreground" />
                        <span>{isEmail ? "Email" : "WhatsApp"}</span>
                        {!globallyAvailable ? (
                          <Badge
                            variant="secondary"
                            className="text-[10px]"
                            title="This channel is disabled in Delivery Channels settings."
                          >
                            Disabled globally
                          </Badge>
                        ) : !providerReady ? (
                          <Badge
                            variant="secondary"
                            className="text-[10px]"
                            title={readiness?.reason}
                          >
                            Setup required
                          </Badge>
                        ) : null}
                        <Switch
                          checked={enabled}
                          onCheckedChange={(checked) =>
                            onToggle(route.eventKey, channel, checked)
                          }
                          disabled={
                            !canUpdate ||
                            isSaving ||
                            !globallyAvailable ||
                            (!providerReady && !enabled)
                          }
                          aria-label={
                            (isEmail ? "Email" : "WhatsApp") +
                            " for " +
                            route.label
                          }
                        />
                      </label>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
