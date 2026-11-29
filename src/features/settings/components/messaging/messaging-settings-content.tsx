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
  useGetMessagingTemplatesQuery,
  useUpdateMessagingSettingsMutation,
  useUpdateMessagingTemplateMutation,
} from "../../api/messaging-settings.api"
import type { MessagingChannelSettings } from "../../types/messaging-settings.types"

import { MessagingDeliveryChannels } from "./messaging-delivery-channels"
import { MessagingTemplatesSection } from "./messaging-templates-section"

const breadcrumbs = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Settings", href: "/dashboard/settings" },
  { label: "Messaging" },
]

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
    data: templates = [],
    isLoading: templatesLoading,
    isFetching: templatesFetching,
    error: templatesError,
    refetch: refetchTemplates,
  } = useGetMessagingTemplatesQuery(undefined, { skip: !canRead })

  const [updateSettings, { isLoading: savingChannel }] =
    useUpdateMessagingSettingsMutation()
  const [updateTemplate, { isLoading: savingTemplate }] =
    useUpdateMessagingTemplateMutation()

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

  async function toggleTemplate(key: string, enabled: boolean) {
    try {
      await updateTemplate({ key, enabled }).unwrap()
      toast.success("Template setting saved")
    } catch (error) {
      toast.error(getErrorMessage(error) || "Unable to update template")
    }
  }

  const isFetching = settingsFetching || templatesFetching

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
            void refetchTemplates()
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

        <MessagingTemplatesSection
          templates={templates}
          isLoading={templatesLoading}
          isFetching={templatesFetching}
          error={templatesError}
          isSaving={savingTemplate}
          canUpdate={canUpdate}
          onToggle={(key, enabled) => void toggleTemplate(key, enabled)}
          onRetry={() => void refetchTemplates()}
        />

        <Alert>
          <AlertTitle>Provider credentials</AlertTitle>
          <AlertDescription className="text-xs leading-relaxed">
            SMTP and Meta WhatsApp credentials remain environment-managed
            secrets. They are not stored or displayed in Messaging Settings. SMS
            and Telegram switches are available for channel control, but
            delivery remains unavailable until their providers are implemented.
          </AlertDescription>
        </Alert>
      </div>
    </PageContainer>
  )
}
