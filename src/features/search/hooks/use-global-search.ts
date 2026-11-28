"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"

import { navigation } from "@/config/navigation.config"
import { usePermission } from "@/hooks/use-permission"
import { useLazyGlobalSearchQuery } from "@/features/search/api/search.api"
import type { SearchResult } from "@/features/search/types/search.types"
import {
  buildLocalPages,
  getGlobalSearchResults,
} from "@/features/search/utils/search.utils"

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_DELAY = 250

/**
 * Owns global search state, local navigation search, API search and navigation.
 */
export function useGlobalSearch() {
  const router = useRouter()
  const { has } = usePermission()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [search, { data, isFetching, isError }] = useLazyGlobalSearchQuery()
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latestQuery = useRef("")

  const localPages = useMemo(() => buildLocalPages(navigation, has), [has])

  const openSearch = useCallback(() => setOpen(true), [])

  const closeSearch = useCallback(() => {
    setOpen(false)
    setQuery("")
    latestQuery.current = ""
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }
    const onOpenSearch = () => openSearch()

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("commerceos:open-search", onOpenSearch)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("commerceos:open-search", onOpenSearch)
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
  }, [openSearch])

  useEffect(() => {
    const term = query.trim()

    if (!open || term.length < MIN_QUERY_LENGTH) return

    if (debounceTimer.current) clearTimeout(debounceTimer.current)

    debounceTimer.current = setTimeout(() => {
      if (latestQuery.current !== term) {
        latestQuery.current = term
        void search(term)
      }
    }, DEBOUNCE_DELAY)

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
  }, [open, query, search])

  const results = useMemo(
    () => getGlobalSearchResults(query, localPages, data?.data ?? []),
    [data?.data, localPages, query]
  )

  const handleSelect = useCallback(
    (result: SearchResult) => {
      closeSearch()
      router.push(result.href)
    },
    [closeSearch, router]
  )

  return {
    open,
    query,
    isFetching,
    isError,
    results,
    openSearch,
    closeSearch,
    setOpen,
    setQuery,
    handleSelect,
  }
}
