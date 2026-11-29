import type { Metadata } from "next"

import { DocumentsContent } from "@/features/documents/components/documents-content"

export const metadata: Metadata = {
  title: "Documents",
  description: "Review generated order, payment and return documents.",
}

export default function DocumentsPage() {
  return <DocumentsContent />
}
