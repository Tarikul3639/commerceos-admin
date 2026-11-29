import { Mail } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

import type { MessagingChannelSettings } from "../../types/messaging-settings.types"

type ChannelKey = keyof MessagingChannelSettings

interface MessagingChannelCardProps {
  channel: {
    key: ChannelKey
    title: string
    description: string
    icon: typeof Mail
    iconClass: string
    comingSoon?: boolean
  }
  enabled: boolean
  isSaving: boolean
  canUpdate: boolean
  onToggle: (key: ChannelKey, enabled: boolean) => void
}

export function MessagingChannelCard({
  channel,
  enabled,
  isSaving,
  canUpdate,
  onToggle,
}: MessagingChannelCardProps) {
  const Icon = channel.icon

  return (
    <Card
      className={cn(
        "gap-0 overflow-hidden border py-0 shadow-sm transition-colors",
        enabled ? "bg-card" : "opacity-70"
      )}
    >
      <CardContent className="flex flex-row items-start gap-4 p-5">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-sm",
            channel.iconClass
          )}
        >
          <Icon className="size-6" />
        </span>

        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="text-base leading-6 font-semibold">{channel.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {channel.description}
          </p>
          {channel.comingSoon && (
            <Badge variant="outline" className="mt-2 text-[10px]">
              Provider coming soon
            </Badge>
          )}
        </div>

        <Badge variant={enabled ? "default" : "secondary"} className="shrink-0">
          {enabled ? "Enabled" : "Disabled"}
        </Badge>
      </CardContent>

      <div className="flex items-center justify-between gap-3 border-t px-5 py-3">
        <span className="text-xs text-muted-foreground">
          {isSaving ? "Saving…" : "Enable channel"}
        </span>
        <Switch
          checked={enabled}
          onCheckedChange={(checked) => onToggle(channel.key, checked)}
          disabled={!canUpdate || isSaving}
          aria-label={`Toggle ${channel.title}`}
        />
      </div>
    </Card>
  )
}
