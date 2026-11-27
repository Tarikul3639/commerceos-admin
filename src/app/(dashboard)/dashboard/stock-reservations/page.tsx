import type { Metadata } from "next"

import { StockReservationsContent } from "@/features/stock-reservations/components/stock-reservations-content"

export const metadata: Metadata = {
  title: "Stock Reservations",
  description: "Monitor checkout inventory reservations.",
}

export default function StockReservationsPage() {
  return <StockReservationsContent />
}
