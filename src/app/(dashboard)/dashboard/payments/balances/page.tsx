import type { Metadata } from "next"
import { GatewayBalancesContent } from "@/features/payments/components/list/gateway-balances-content"

export const metadata: Metadata = {
  title: "Gateway Balances",
  description: "View payment gateway account balances.",
}

export default function GatewayBalancesPage() {
  return <GatewayBalancesContent />
}
