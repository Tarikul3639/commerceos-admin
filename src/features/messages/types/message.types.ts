import type { PaginatedResponse } from "@/types/pagination"

export type MessageChannel =
  | "SYSTEM"
  | "EMAIL"
  | "WHATSAPP"
  | "SMS"
  | "TELEGRAM"
export type MessageStatus =
  | "PENDING"
  | "QUEUED"
  | "PROCESSING"
  | "ACCEPTED"
  | "SENT"
  | "DELIVERED"
  | "READ"
  | "RETRYING"
  | "FAILED"
  | "CANCELLED"

export interface MessageAttempt {
  id: string
  attemptNumber: number
  status: MessageStatus
  provider: string | null
  providerMessageId: string | null
  errorCode: string | null
  errorMessage: string | null
  retryable: boolean
  startedAt: string
  finishedAt: string | null
  retryAt: string | null
}

export interface Message {
  id: string
  channel: MessageChannel
  type: string
  status: MessageStatus
  priority: string
  recipientType: string
  recipientName: string | null
  recipientEmail: string | null
  recipientPhone: string | null
  templateKey: string | null
  subject: string | null
  preview: string | null
  provider: string | null
  attemptCount: number
  maxAttempts: number
  sentAt: string | null
  deliveredAt: string | null
  failedAt: string | null
  lastError: string | null
  entityType: string | null
  entityId: string | null
  createdAt: string
  updatedAt: string
  attempts?: MessageAttempt[]
  providerMessageId?: string | null
  scheduledAt?: string | null
  nextRetryAt?: string | null
  acceptedAt?: string | null
  readAt?: string | null
  triggeredBy?: { id: string; name: string; email: string } | null
}

export interface MessageQuery {
  page?: number
  limit?: number
  search?: string
  recipient?: string
  templateKey?: string
  channel?: MessageChannel
  status?: MessageStatus
  fromDate?: string
  toDate?: string
}

export type MessagesResponse = PaginatedResponse<Message>

export interface MessageSummary {
  total: number
  accepted: number
  delivered: number
  pending: number
  failed: number
  cancelled: number
  byChannel: Partial<Record<MessageChannel, number>>
}
