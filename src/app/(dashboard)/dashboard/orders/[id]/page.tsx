import type { Metadata } from "next"

import { OrderDetailsContent } from "@/features/orders/components/details/order-details-content"

export const metadata: Metadata = {
  title: "Order Details",
  description: "Review order items, payment and fulfilment information.",
}

export default function OrderDetailsPage() {
  return <OrderDetailsContent />
}
