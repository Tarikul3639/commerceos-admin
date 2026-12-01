"use client"

import type { ChatStatus, UIMessage } from "ai"

import { AssistantComposer } from "./assistant-composer"
import { AssistantConversation } from "./assistant-conversation"
import { AssistantHeader } from "./assistant-header"

interface AssistantPanelProps {
  messages: UIMessage[]
  status: ChatStatus
  hasError: boolean
  errorMessage: string | null
  onSend: (text: string) => void
  onStop: () => void
  isFullscreen: boolean
  onToggleFullscreen: () => void
  onClose: () => void
}

export function AssistantPanel({
  messages,
  status,
  hasError,
  errorMessage,
  onSend,
  onStop,
  isFullscreen,
  onToggleFullscreen,
  onClose,
}: AssistantPanelProps) {
  const isBusy = status === "submitted" || status === "streaming"

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-background">
      <header className="sticky top-0 z-20 shrink-0 border-b bg-background">
        <AssistantHeader
          isFullscreen={isFullscreen}
          onToggleFullscreen={onToggleFullscreen}
          onClose={onClose}
        />
      </header>

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        <AssistantConversation
          messages={messages}
          isBusy={isBusy}
          hasError={hasError}
          errorMessage={errorMessage}
          onSend={onSend}
        />
      </main>

      <footer className="sticky bottom-0 z-20 shrink-0 border-t bg-background">
        <AssistantComposer isBusy={isBusy} onSend={onSend} onStop={onStop} />
      </footer>
    </div>
  )
}
