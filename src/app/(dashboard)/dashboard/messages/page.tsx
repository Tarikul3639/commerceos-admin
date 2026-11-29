import type { Metadata } from "next"
import { MessagesContent } from "@/features/messages/components/messages-content"

export const metadata: Metadata = {
  title: "Messages",
  description: "Monitor message delivery across all communication channels.",
}

export default function MessagesPage() {
  return <MessagesContent />
}
