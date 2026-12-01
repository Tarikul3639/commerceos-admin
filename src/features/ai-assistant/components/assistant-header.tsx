"use client"

import { Maximize2, Minimize2, PanelRightClose, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface AssistantHeaderProps {
  isFullscreen: boolean
  onToggleFullscreen: () => void
  onClose: () => void
}

export function AssistantHeader({
  isFullscreen,
  onToggleFullscreen,
  onClose,
}: AssistantHeaderProps) {
  return (
    <div className="flex h-16 shrink-0 items-center justify-between gap-3 px-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Sparkles className="size-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-sm font-semibold">AI Assistant</h2>
            <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
              Admin
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">CommerceOS assistant</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden md:inline-flex"
          onClick={onToggleFullscreen}
          aria-label={
            isFullscreen
              ? "Restore AI Assistant sidebar"
              : "Expand AI Assistant"
          }
          title={isFullscreen ? "Restore sidebar" : "Expand to full screen"}
        >
          {isFullscreen ? (
            <Minimize2 className="size-4" />
          ) : (
            <Maximize2 className="size-4" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          aria-label="Close AI Assistant"
        >
          <PanelRightClose className="size-4" />
        </Button>
      </div>
    </div>
  )
}
