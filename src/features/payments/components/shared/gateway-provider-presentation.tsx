import { providerMeta } from "@/features/settings/components/payment-gateway/payment-gateway-meta"
import type { PaymentProvider } from "@/features/settings/types/payment-gateway.types"

export function getGatewayPresentation(provider: string) {
  const key = provider.toUpperCase() as PaymentProvider

  return key in providerMeta ? providerMeta[key] : providerMeta.MANUAL
}
