import type { NavigationGroup } from "@/config/navigation.config"
import type { Permission } from "@/config/permissions.config"
import type { SearchResult } from "@/features/search/types/search.types"

type PermissionChecker = (permission: Permission) => boolean

const IGNORED_SEARCH_WORDS = ["page", "pages", "screen", "go", "to", "open"]

/**
 * Build searchable page records from the sidebar navigation.
 * Nested pages inherit their parent item's icon when they do not define one.
 */
export function buildLocalPages(
  navigation: NavigationGroup[],
  hasPermission: PermissionChecker
): SearchResult[] {
  const pages: SearchResult[] = []

  for (const group of navigation) {
    const visit = (
      items: NavigationGroup["items"],
      parentTitle?: string,
      parentIcon?: NavigationGroup["items"][number]["icon"]
    ) => {
      for (const item of items) {
        if (item.href && (!item.permission || hasPermission(item.permission))) {
          pages.push({
            id: item.href,
            title: item.title,
            category: "Pages",
            description: [group.title, parentTitle].filter(Boolean).join(" · "),
            href: item.href,
            icon: item.icon ?? parentIcon,
          })
        }

        if (item.children?.length) {
          visit(item.children, item.title, item.icon ?? parentIcon)
        }
      }
    }

    visit(group.items)
  }

  return pages
}

/** Combine matching local pages with API-backed records without duplicate routes. */
export function getGlobalSearchResults(
  query: string,
  localPages: SearchResult[],
  recordResults: SearchResult[]
): SearchResult[] {
  const term = query.trim().toLocaleLowerCase()
  if (term.length < 2) return []

  const searchableTerms = term
    .split(/\s+/)
    .filter((word) => !IGNORED_SEARCH_WORDS.includes(word))

  const matchingPages = localPages.filter((page) => {
    const searchableText = [page.title, page.description, page.href]
      .join(" ")
      .toLocaleLowerCase()

    return searchableTerms.every((word) => searchableText.includes(word))
  })

  const pageHrefs = new Set(matchingPages.map((page) => page.href))

  return [
    ...matchingPages,
    ...recordResults.filter((result) => !pageHrefs.has(result.href)),
  ]
}
