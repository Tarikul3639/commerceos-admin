import {
  Bell,
  FileText,
  Mail,
  MessageCircle,
  Send,
  Smartphone,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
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

import type { MessagingTemplate } from "../../types/messaging-settings.types"

const channelColumns = [
  { key: "SYSTEM", label: "In-app", icon: Bell },
  { key: "EMAIL", label: "Email", icon: Mail },
  { key: "WHATSAPP", label: "WhatsApp", icon: MessageCircle },
  { key: "SMS", label: "SMS", icon: Smartphone },
  { key: "TELEGRAM", label: "Telegram", icon: Send },
] as const

interface TemplateGroup {
  name: string
  description: string
  templates: Partial<Record<MessagingTemplate["channel"], MessagingTemplate>>
}

interface MessagingTemplatesSectionProps {
  templates: MessagingTemplate[]
  isLoading: boolean
  isFetching: boolean
  error: unknown
  isSaving: boolean
  canUpdate: boolean
  onToggle: (key: string, enabled: boolean) => void
  onRetry: () => void
}

export function MessagingTemplatesSection({
  templates,
  isLoading,
  isFetching,
  error,
  isSaving,
  canUpdate,
  onToggle,
  onRetry,
}: MessagingTemplatesSectionProps) {
  const groups = templates.reduce<TemplateGroup[]>((result, template) => {
    const name = template.key.split(".").slice(1).join(".")
    const groupIndex = result.findIndex((item) => item.name === name)

    if (groupIndex === -1) {
      result.push({
        name,
        description: template.description ?? "",
        templates: { [template.channel]: template },
      })
      return result
    }

    result[groupIndex].templates[template.channel] = template
    return result
  }, [])

  groups.sort((a, b) => a.name.localeCompare(b.name))

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Could not load message templates</AlertTitle>
        <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
          <span>Registered templates are temporarily unavailable.</span>
          <Button variant="outline" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <FileText className="size-4 text-muted-foreground" />
          Message templates
        </CardTitle>
        <CardDescription>
          Enable or disable registered templates for each delivery channel.
          Changes are saved automatically.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4 border-t pt-4"
              >
                <div className="space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-56 max-w-full" />
                </div>
                <div className="flex gap-8">
                  {channelColumns.map((channel) => (
                    <Skeleton key={channel.key} className="h-6 w-8" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={cn("transition-opacity", isFetching && "opacity-70")}>
            <div className="hidden grid-cols-[minmax(0,1fr)_repeat(5,88px)] items-center gap-3 border-b pb-3 lg:grid">
              <span className="text-xs font-medium text-muted-foreground">
                Template
              </span>
              {channelColumns.map((channel) => {
                const Icon = channel.icon
                return (
                  <span
                    key={channel.key}
                    className="flex items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground"
                  >
                    <Icon className="size-3.5" />
                    {channel.label}
                  </span>
                )
              })}
            </div>

            <div className="divide-y">
              {groups.map((group) => (
                <div
                  key={group.name}
                  className="grid gap-3 py-4 lg:grid-cols-[minmax(0,1fr)_repeat(5,88px)] lg:items-center"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium break-all">
                      {group.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {group.description}
                    </p>
                  </div>

                  {channelColumns.map((channel) => {
                    const template = group.templates[channel.key]
                    const Icon = channel.icon

                    return (
                      <div
                        key={channel.key}
                        className="flex items-center justify-between gap-3 lg:justify-center"
                      >
                        <span className="flex items-center gap-2 text-sm text-muted-foreground lg:hidden">
                          <Icon className="size-3.5" />
                          {channel.label}
                        </span>
                        {template ? (
                          <Switch
                            checked={template.enabled}
                            onCheckedChange={(checked) =>
                              onToggle(template.key, checked)
                            }
                            disabled={
                              !canUpdate ||
                              isSaving ||
                              template.status !== "ACTIVE"
                            }
                            aria-label={`Enable ${group.name} via ${channel.label}`}
                          />
                        ) : (
                          <span
                            className="hidden text-xs text-muted-foreground lg:inline"
                            aria-label={`${channel.label} template unavailable`}
                          >
                            —
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}

              {groups.length === 0 && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No registered message templates.
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
