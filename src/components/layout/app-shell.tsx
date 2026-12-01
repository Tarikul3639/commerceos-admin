"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useAuth } from "@/hooks/use-auth"
import { useGetMyAIAccessQuery } from "@/features/settings/api/ai-access.api"

import { AppSidebar } from "./sidebar/app-sidebar"
import { AppHeader } from "./app-header"
import { Assistant } from "@/features/ai-assistant/components/assistant"

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantFullscreen, setAssistantFullscreen] = useState(false)
  const { user, isLoading: isAuthLoading } = useAuth()
  const {
    data: aiAccess,
    isLoading: isLoadingAIAccess,
    isError: hasAIAccessError,
  } = useGetMyAIAccessQuery(undefined, {
    skip: !user,
    pollingInterval: 60_000,
    refetchOnFocus: true,
  })

  // Fail closed while the backend's persisted role policy is unknown.
  const canUseAssistant = Boolean(
    user &&
      !isAuthLoading &&
      !isLoadingAIAccess &&
      !hasAIAccessError &&
      aiAccess?.enabled
  )

  const handleToggleAssistant = () => {
    if (!canUseAssistant) return

    setAssistantOpen((open) => {
      if (open) return false
      setAssistantFullscreen(false)
      return true
    })
  }

  return (
    <TooltipProvider>
      <SidebarProvider className="dashboard-app-shell h-dvh min-h-0 overflow-hidden">
        <AppSidebar />

        <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          <AppHeader
            onToggleAssistant={handleToggleAssistant}
            showAssistant={canUseAssistant}
          />

          <main className="min-h-0 min-w-0 flex-1 overscroll-contain overflow-y-auto p-2 sm:p-3 md:p-4">
            {children}
          </main>
        </div>
        {canUseAssistant && (
          <Assistant
            open={assistantOpen}
            isFullscreen={assistantFullscreen}
            onToggleFullscreen={() =>
              setAssistantFullscreen((fullscreen) => !fullscreen)
            }
            onClose={() => setAssistantOpen(false)}
          />
        )}
      </SidebarProvider>
    </TooltipProvider>
  )
}