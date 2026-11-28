import type { LucideIcon } from "lucide-react"

export interface SearchResult {
  id: string
  title: string
  category: string
  description: string
  href: string
  imageUrl?: string | null
  icon?: LucideIcon
}

export interface SearchResponse {
  data: SearchResult[]
}
