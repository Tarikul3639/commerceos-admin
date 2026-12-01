"use client"

import { RefreshCw } from "lucide-react"

import { PageContainer } from "@/components/layout/page-container"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"
import { cn } from "@/lib/utils"

import { useGetAISettingsQuery } from "../../api/ai-settings.api"
import { AIAccessSettings } from "./ai-access-settings"
import { AISettingsEditor } from "./ai-settings-editor"

const breadcrumbs = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Settings", href: "/dashboard/settings" },
  { label: "AI" },
]

/** Loads AI configuration and applies the shared Settings permission boundary. */
export function AISettingsContent() {
  const permission = usePermission()
  const canRead = permission.has(Permission.SETTING_READ)
  const canUpdate = permission.has(Permission.SETTING_UPDATE)
  const { data, isLoading, isFetching, error, refetch } = useGetAISettingsQuery(
    undefined,
    { skip: !canRead }
  )

  return (
    <PageContainer
      access={canRead}
      accessFallback={<UnauthorizedContent />}
      title="AI Settings"
      breadcrumbs={breadcrumbs}
      pageHeaderAction={
        <Button
          variant="outline"
          size="sm"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          <RefreshCw className={cn("size-4", isFetching && "animate-spin")} />
          Refresh
        </Button>
      }
    >
      <div className="mx-auto w-full space-y-8 pb-8">
        <div className="space-y-1 border-b pb-4">
          <h2 className="text-base font-semibold tracking-tight">
            Provider configuration
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Choose the AI service used by CommerceOS and configure the model IDs
            available for each provider.
          </p>
        </div>
        {error ? (
          <Alert variant="destructive">
            <AlertTitle>Could not load AI settings</AlertTitle>
            <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
              <span>AI configuration is temporarily unavailable.</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void refetch()}
              >
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        ) : isLoading || !data ? (
          <Card>
            <CardHeader>
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-72 max-w-full" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-40" />
              <Skeleton className="h-12" />
            </CardContent>
          </Card>
        ) : (
          <AISettingsEditor
            key={data.updatedAt}
            settings={data}
            canUpdate={canUpdate}
            isFetching={isFetching}
          />
        )}
        <AIAccessSettings canRead={canRead} canUpdate={canUpdate} />
      </div>
    </PageContainer>
  )
}
