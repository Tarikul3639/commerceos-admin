export type AIAccessActorType = "STAFF" | "CUSTOMER" | "GUEST"
export type AIAccessRole = "SUPER_ADMIN" | "ADMIN" | "MANAGER" | "EMPLOYEE"

export interface AIAccessPolicy {
  id: string
  actorType: AIAccessActorType
  role: AIAccessRole | null
  enabled: boolean
  createdAt: string
  updatedAt: string
}

export interface UpdateAIAccessPolicyRequest {
  actorType: AIAccessActorType
  role?: AIAccessRole
  enabled: boolean
}
