export interface MessagingChannelSettings {
  system: boolean
  email: boolean
  whatsapp: boolean
  sms: boolean
  telegram: boolean
}

export type UpdateMessagingChannelSettings = Partial<MessagingChannelSettings>
export type CustomerDeliveryChannel = "EMAIL" | "WHATSAPP"

export interface MessagingEventRoute {
  eventKey: string
  label: string
  description: string
  availableChannels: CustomerDeliveryChannel[]
  enabledChannels: CustomerDeliveryChannel[]
  channelReadiness?: Partial<
    Record<CustomerDeliveryChannel, { ready: boolean; reason?: string }>
  >
}

export interface UpdateMessagingEventRoute {
  eventKey: string
  channels: CustomerDeliveryChannel[]
}
