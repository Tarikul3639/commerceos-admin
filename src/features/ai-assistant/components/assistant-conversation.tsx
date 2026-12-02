"use client"

import type { UIMessage } from "ai"
import { Bot, LoaderCircle } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useGetCurrentUserQuery } from "@/features/auth/auth.api"

import { AssistantMessage } from "./assistant-message"

interface AssistantConversationProps {
  messages: UIMessage[]
  isBusy: boolean
  hasError: boolean
  errorMessage: string | null
  onSend: (text: string) => void
}

export function AssistantConversation({
  messages,
  isBusy,
  hasError,
  errorMessage,
  onSend,
}: AssistantConversationProps) {
  const { data: currentUser } = useGetCurrentUserQuery()

  return (
    <MessageScrollerProvider>
      <MessageScroller className="min-h-0 flex-1">
        <MessageScrollerViewport>
          <MessageScrollerContent className="gap-5 p-3">
            {messages.length === 0 ? (
              <div className="flex min-h-full flex-1 flex-col items-center justify-center px-3 py-8 text-center">
                <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Bot className="size-6" />
                </div>
                <h3 className="text-base font-semibold">How can I help?</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  Ask about your store, settings, or the page you are currently
                  viewing.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onSend("Explain the current admin page.")}
                  >
                    Explain this page
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onSend("What can you help me with?")}
                  >
                    What can you do?
                  </Button>
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.role === "user"}
                >
                  <AssistantMessage
                    message={message}
                    userAvatar={currentUser?.avatar}
                  />
                </MessageScrollerItem>
              ))
            )}

            {isBusy && (
              <Message>
                <MessageAvatar>
                  <Avatar size="sm">
                    <AvatarFallback>
                      <Bot className="size-3.5" />
                    </AvatarFallback>
                  </Avatar>
                </MessageAvatar>
                <MessageContent className="gap-1">
                  <MessageHeader className="px-0">
                    CommerceOS Assistant
                  </MessageHeader>
                  <Bubble variant="ghost">
                    <BubbleContent className="flex items-center gap-2 px-0 py-0 text-muted-foreground">
                      <LoaderCircle className="size-3.5 animate-spin" />
                      <span className="text-xs">Thinking...</span>
                    </BubbleContent>
                  </Bubble>
                </MessageContent>
              </Message>
            )}

            {hasError && (
              <Message>
                <MessageContent>
                  <Alert variant="destructive" className="text-xs!">
                    <AlertDescription>
                      {errorMessage ??
                        "The assistant couldn't complete your request. Please try again."}
                    </AlertDescription>
                  </Alert>
                </MessageContent>
              </Message>
            )}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}
