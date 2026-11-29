export type GatewayBalanceStatus =
  "CONNECTED" | "DISABLED" | "UNSUPPORTED" | "ERROR"

export interface GatewayBalanceCurrency {
  currency: string
  availableAmount: string
  pendingAmount: string
}

export interface GatewayBalance {
  gatewayId: string
  provider: string
  displayName: string
  isEnabled: boolean
  mode: "TEST" | "LIVE"
  status: GatewayBalanceStatus
  currencies: GatewayBalanceCurrency[]
  lastSyncedAt: string | null
  livemode?: boolean
  message?: string
}

export interface GatewayBalanceHistoryItem {
  id: string
  currency: string
  availableAmount: string
  pendingAmount: string
  fetchedAt: string
}

export interface GatewayBalanceDetails extends GatewayBalance {
  history: GatewayBalanceHistoryItem[]
}

export function formatGatewayAmount(amount: string, currency: string) {
  const value = Number(amount)

  if (!Number.isFinite(value)) return `${amount} ${currency}`

  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency.toUpperCase(),
      maximumFractionDigits: 4,
    }).format(value)
  } catch {
    return `${amount} ${currency.toUpperCase()}`
  }
}
