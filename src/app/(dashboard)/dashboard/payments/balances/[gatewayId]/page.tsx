import type { Metadata } from "next"
import { GatewayBalanceDetailsContent } from "@/features/payments/components/details/gateway-balance-details-content"

export const metadata: Metadata = {
  title: "Gateway Balance Details",
  description: "View a payment gateway balance and its history.",
}

interface GatewayBalancePageProps {
  params: Promise<{ gatewayId: string }>
}

export default async function GatewayBalancePage({
  params,
}: GatewayBalancePageProps) {
  const { gatewayId } = await params
  return <GatewayBalanceDetailsContent gatewayId={gatewayId} />
}
