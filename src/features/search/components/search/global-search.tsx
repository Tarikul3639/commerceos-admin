"use client"

import { SearchCommand } from "./search-command"
import { useGlobalSearch } from "@/features/search/hooks/use-global-search"

export function GlobalSearch() {
  const {
    open,
    query,
    isFetching,
    isError,
    results,
    openSearch,
    closeSearch,
    setQuery,
    handleSelect,
  } = useGlobalSearch()

  return (
    <SearchCommand
      open={open}
      onOpenChange={(nextOpen) => (nextOpen ? openSearch() : closeSearch())}
      query={query}
      onQueryChange={setQuery}
      isFetching={isFetching}
      isError={isError}
      results={results}
      onSelect={handleSelect}
    />
  )
}
