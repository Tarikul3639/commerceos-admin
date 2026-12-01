"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

import { AppSidebar } from "./sidebar/app-sidebar"
import { AppHeader } from "./app-header"

import { Assistant } from "@/features/ai-assistant/components/assistant"
interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantFullscreen, setAssistantFullscreen] = useState(false)

  const handleToggleAssistant = () => {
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
          <AppHeader onToggleAssistant={handleToggleAssistant} />

          <main className="min-h-0 min-w-0 flex-1 overscroll-contain overflow-y-auto p-2 sm:p-3 md:p-4">
            {children}
          </main>
        </div>
        <Assistant
          open={assistantOpen}
          isFullscreen={assistantFullscreen}
          onToggleFullscreen={() =>
            setAssistantFullscreen((fullscreen) => !fullscreen)
          }
          onClose={() => setAssistantOpen(false)}
        />
      </SidebarProvider>
    </TooltipProvider>
  )
}
