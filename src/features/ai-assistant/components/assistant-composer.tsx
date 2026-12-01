"use client"

import { useState, type FormEvent, type KeyboardEvent } from "react"
import { Send, Square } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"

interface AssistantComposerProps {
  isBusy: boolean
  onSend: (text: string) => void
  onStop: () => void
}

export function AssistantComposer({
  isBusy,
  onSend,
  onStop,
}: AssistantComposerProps) {
  const [input, setInput] = useState("")

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const prompt = input.trim()

    if (!prompt || isBusy) return

    onSend(prompt)
    setInput("")
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="shrink-0 space-y-2 p-3">
      <InputGroup>
        <InputGroupTextarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          rows={2}
          maxLength={20_000}
          disabled={isBusy}
          aria-label="Message the AI assistant"
          className="field-sizing-content max-h-45! min-h-12! overflow-y-auto px-3 py-2.5 text-sm"
        />

        <InputGroupAddon align="block-end" className="justify-between">
          <span className="text-[11px] text-muted-foreground">
            Enter to send · Shift + Enter for a new line
          </span>

          {isBusy ? (
            <InputGroupButton
              type="button"
              variant="secondary"
              size="icon-sm"
              onClick={onStop}
              aria-label="Stop generating"
            >
              <Square className="size-3.5 fill-current" />
            </InputGroupButton>
          ) : (
            <InputGroupButton
              type="submit"
              variant="default"
              size="icon-sm"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send className="size-3.5" />
            </InputGroupButton>
          )}
        </InputGroupAddon>
      </InputGroup>

      <p className="text-center text-[10px] text-muted-foreground">
        AI responses can be inaccurate. Review important information.
      </p>
    </form>
  )
}
