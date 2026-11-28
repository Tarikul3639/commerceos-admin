"use client"

import { useEffect } from "react"

/**
 * Scrolls a deep-linked variant into view, briefly highlights it, then removes
 * the SKU query parameter so the focus behavior does not repeat on navigation.
 */
export function useFocusProductVariant(
  targetSku: string | null,
  isLoading: boolean,
  variants: unknown[]
) {
  useEffect(() => {
    if (!targetSku || isLoading) return

    let timeout: number | undefined
    const frame = requestAnimationFrame(() => {
      const row = document.getElementById(`variant-${targetSku}`)
      if (!row) return

      row.scrollIntoView({ behavior: "smooth", block: "center" })
      row.classList.add("bg-primary/10", "outline", "outline-primary/40")
      timeout = window.setTimeout(() => {
        row.classList.remove("bg-primary/10", "outline", "outline-primary/40")
        const url = new URL(window.location.href)
        url.searchParams.delete("sku")
        window.history.replaceState({}, "", url.toString())
      }, 2500)
    })

    return () => {
      cancelAnimationFrame(frame)
      if (timeout !== undefined) window.clearTimeout(timeout)
    }
  }, [targetSku, isLoading, variants])
}
