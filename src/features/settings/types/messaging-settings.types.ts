export interface MessagingChannelSettings {
  system: boolean
  email: boolean
  whatsapp: boolean
  sms: boolean
  telegram: boolean
}

export type UpdateMessagingChannelSettings = Partial<MessagingChannelSettings>

export interface MessagingTemplate {
  key: string
  channel: "SYSTEM" | "EMAIL" | "WHATSAPP" | "SMS" | "TELEGRAM"
  type:
    | "TRANSACTIONAL"
    | "AUTHENTICATION"
    | "NOTIFICATION"
    | "ALERT"
    | "MARKETING"
  status: "DRAFT" | "ACTIVE" | "ARCHIVED"
  enabled: boolean
  locale?: string
  subject?: string
  requiredVariables: string[]
  description?: string
  version?: number
}
