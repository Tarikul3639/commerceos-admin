import type { Metadata } from "next"

import { CheckoutsContent } from "@/features/checkouts/components/checkouts-content"

export const metadata: Metadata = {
  title: "Abandoned Checkouts",
  description: "Review and recover abandoned customer checkouts.",
}

/** Admin entry point for reviewing expired/cancelled payment attempts. */
export default function CheckoutsPage() {
  return <CheckoutsContent />
}
