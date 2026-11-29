import { Bell, Mail, MessageCircle, Send, Smartphone } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

import type { MessagingChannelSettings } from "../../types/messaging-settings.types"

import { MessagingChannelCard } from "./messaging-channel-card"

type ChannelKey = keyof MessagingChannelSettings

const channels = [
  {
    key: "email",
    title: "Email",
    description: "Transactional and notification emails sent through SMTP.",
    icon: Mail,
    iconClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
  {
    key: "whatsapp",
    title: "WhatsApp",
    description: "Messages delivered through the Meta Cloud API.",
    icon: MessageCircle,
    iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "system",
    title: "In-app notifications",
    description: "Notifications delivered to the staff notification inbox.",
    icon: Bell,
    iconClass: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    key: "sms",
    title: "SMS",
    description: "SMS delivery provider integration coming soon.",
    icon: Smartphone,
    iconClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    comingSoon: true,
  },
  {
    key: "telegram",
    title: "Telegram",
    description: "Telegram delivery provider integration coming soon.",
    icon: Send,
    iconClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
    comingSoon: true,
  },
] satisfies Array<{
  key: ChannelKey
  title: string
  description: string
  icon: typeof Mail
  iconClass: string
  comingSoon?: boolean
}>

interface MessagingDeliveryChannelsProps {
  settings?: MessagingChannelSettings
  isLoading: boolean
  isFetching: boolean
  error: unknown
  isSaving: boolean
  canUpdate: boolean
  onToggle: (key: ChannelKey, enabled: boolean) => void
  onRetry: () => void
}

export function MessagingDeliveryChannels({
  settings,
  isLoading,
  isFetching,
  error,
  isSaving,
  canUpdate,
  onToggle,
  onRetry,
}: MessagingDeliveryChannelsProps) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold">Delivery channels</h2>
        <p className="text-xs text-muted-foreground">
          Choose which channels are available for message delivery.
        </p>
      </div>

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Could not load messaging settings</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
            <span>Channel settings are temporarily unavailable.</span>
            <Button variant="outline" size="sm" onClick={onRetry}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      ) : isLoading || !settings ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {channels.map((channel) => (
            <Skeleton key={channel.key} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : (
        <div
          className={cn(
            "grid gap-3 transition-opacity sm:grid-cols-2 xl:grid-cols-3",
            isFetching && "opacity-70"
          )}
        >
          {channels.map((channel) => (
            <MessagingChannelCard
              key={channel.key}
              channel={channel}
              enabled={settings[channel.key]}
              isSaving={isSaving}
              canUpdate={canUpdate}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </section>
  )
}
