import type { Metadata } from "next"

import { ReturnDetailsContent } from "@/features/returns/components/return-details-content"

export const metadata: Metadata = {
  title: "Return Details",
  description: "Review and process a customer product return.",
}

export default function ReturnDetailsPage() {
  return <ReturnDetailsContent />
}
