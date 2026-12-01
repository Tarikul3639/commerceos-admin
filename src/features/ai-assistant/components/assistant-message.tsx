"use client"

import type { UIMessage } from "ai"
import { Bot, UserRound } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { Bubble, BubbleContent } from "@/components/ui/bubble"

import { MarkdownRenderer } from "./markdown-renderer"

interface AssistantMessageProps {
  message: UIMessage
  userAvatar?: string | null
}

export function AssistantMessage({
  message,
  userAvatar,
}: AssistantMessageProps) {
  const isUser = message.role === "user"

  return (
    <Message align={isUser ? "end" : "start"}>
      <MessageAvatar className="min-h-8 min-w-8">
        <Avatar size="sm" className="after:hidden">
          {isUser && userAvatar && (
            <AvatarImage src={userAvatar} alt="Your profile" />
          )}
          <AvatarFallback>
            {isUser ? (
              <UserRound className="size-3.5" />
            ) : (
              <Bot className="size-3.5" />
            )}
          </AvatarFallback>
        </Avatar>
      </MessageAvatar>

      <MessageContent className="min-w-0 gap-1.5">
        <MessageHeader>{isUser ? "You" : "CommerceOS Assistant"}</MessageHeader>
        <Bubble
          variant={isUser ? "tinted" : "ghost"}
          align={isUser ? "end" : "start"}
        >
          <BubbleContent className="py-1">
            {message.parts.map((part, index) =>
              part.type === "text" ? (
                <MarkdownRenderer key={index} content={part.text} />
              ) : null
            )}
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}
