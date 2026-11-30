"use client"

import { RefreshCw } from "lucide-react"
import { toast } from "sonner"

import { PageContainer } from "@/components/layout/page-container"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"
import { cn } from "@/lib/utils"
import { getErrorMessage } from "@/lib/utils/error"

import {
  useGetMessagingSettingsQuery,
  useGetMessagingEventRoutesQuery,
  useUpdateMessagingSettingsMutation,
  useUpdateMessagingEventRouteMutation,
} from "../../api/messaging-settings.api"
import type {
  CustomerDeliveryChannel,
  MessagingChannelSettings,
} from "../../types/messaging-settings.types"

import { MessagingDeliveryChannels } from "./messaging-delivery-channels"
import { MessagingEventRoutes } from "./messaging-event-routes"

const breadcrumbs = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Settings", href: "/dashboard/settings" },
  { label: "Messaging" },
]

/** Composes global delivery controls and per-event notification routes. */
export function MessagingSettingsContent() {
  const permission = usePermission()
  const canRead = permission.has(Permission.SETTING_READ)
  const canUpdate = permission.has(Permission.SETTING_UPDATE)

  const {
    data: settings,
    isLoading: settingsLoading,
    isFetching: settingsFetching,
    error: settingsError,
    refetch: refetchSettings,
  } = useGetMessagingSettingsQuery(undefined, { skip: !canRead })

  const {
    data: routes = [],
    isLoading: routesLoading,
    isFetching: routesFetching,
    error: routesError,
    refetch: refetchRoutes,
  } = useGetMessagingEventRoutesQuery(undefined, { skip: !canRead })

  const [updateSettings, { isLoading: savingChannel }] =
    useUpdateMessagingSettingsMutation()
  const [updateRoute, { isLoading: savingRoute }] =
    useUpdateMessagingEventRouteMutation()
  async function toggleChannel(
    key: keyof MessagingChannelSettings,
    enabled: boolean
  ) {
    try {
      await updateSettings({ [key]: enabled }).unwrap()
      toast.success("Messaging channel setting saved")
    } catch (error) {
      toast.error(
        getErrorMessage(error) || "Unable to update messaging channel"
      )
    }
  }

  async function toggleRoute(
    eventKey: string,
    channel: CustomerDeliveryChannel,
    enabled: boolean
  ) {
    const route = routes.find((item) => item.eventKey === eventKey)
    if (!route) return
    const channels = enabled
      ? [...route.enabledChannels, channel]
      : route.enabledChannels.filter((item) => item !== channel)
    try {
      await updateRoute({ eventKey, channels }).unwrap()
      toast.success("Notification routing saved")
    } catch (error) {
      toast.error(
        getErrorMessage(error) || "Unable to update notification routing"
      )
    }
  }

  const isFetching = settingsFetching || routesFetching

  return (
    <PageContainer
      access={canRead}
      accessFallback={<UnauthorizedContent />}
      title="Messaging Settings"
      breadcrumbs={breadcrumbs}
      pageHeaderAction={
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            void refetchSettings()
            void refetchRoutes()
          }}
          disabled={isFetching}
        >
          <RefreshCw className={cn("size-4", isFetching && "animate-spin")} />
          <span className="hidden sm:inline">Refresh</span>
        </Button>
      }
    >
      <div className="mx-auto w-full space-y-6 pb-8">
        <MessagingDeliveryChannels
          settings={settings}
          isLoading={settingsLoading}
          isFetching={settingsFetching}
          error={settingsError}
          isSaving={savingChannel}
          canUpdate={canUpdate}
          onToggle={(key, enabled) => void toggleChannel(key, enabled)}
          onRetry={() => void refetchSettings()}
        />

        <MessagingEventRoutes
          routes={routes}
          isLoading={routesLoading}
          isFetching={routesFetching}
          error={routesError}
          isSaving={savingRoute}
          canUpdate={canUpdate}
          globallyEnabled={
            settings
              ? { email: settings.email, whatsapp: settings.whatsapp }
              : undefined
          }
          onToggle={(eventKey, channel, enabled) =>
            void toggleRoute(eventKey, channel, enabled)
          }
          onRetry={() => void refetchRoutes()}
        />

        <Alert>
          <AlertTitle>Provider credentials and channel availability</AlertTitle>
          <AlertDescription className="text-xs leading-relaxed">
            SMTP and Meta WhatsApp credentials remain environment-managed
            secrets. SMS and Telegram providers are not implemented, and
            customer in-app inbox delivery is not supported yet. Only channels
            with an active event template and configured provider mapping can be
            selected.
          </AlertDescription>
        </Alert>
      </div>
    </PageContainer>
  )
}
