export type AIProviderId = "openai" | "google" | "anthropic" | "meta"

export interface AISettings {
  activeProvider: AIProviderId
  openaiModel: string
  googleModel: string
  anthropicModel: string
  metaModel: string
  activeProviderConfigured: boolean
  updatedAt: string
}

export interface UpdateAISettingsRequest {
  activeProvider: AIProviderId
  openaiModel: string
  googleModel: string
  anthropicModel: string
  metaModel: string
}
