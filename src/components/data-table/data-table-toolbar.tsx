import { type ReactNode } from "react"

import { type ReactTable, type RowData } from "@tanstack/react-table"

import { cn } from "@/lib/utils"

import type { DataTableFeatures } from "./data-table-features"
import { DataTableColumnVisibility } from "./data-table-column-visibility"
import { DataTableSearch } from "./data-table-search"

interface DataTableToolbarProps<TData extends RowData> {
  /** TanStack Table instance. */
  table: ReactTable<DataTableFeatures, TData>

  /** Table title displayed above the controls. */
  title: string

  /** Optional table description. */
  description?: string

  /** Search configuration. */
  search?: {
    value: string
    onChange: (value: string) => void
    placeholder?: string
    className?: string
  }

  /** Shows or hides the column visibility button. */
  columnVisibility?: boolean

  /** Custom toolbar filters. */
  filters?: ReactNode

  /** Custom actions displayed in a wrapping action group. */
  actions?: ReactNode

  /** Additional classes for the toolbar container. */
  className?: string
}

/** Renders a responsive toolbar without forcing controls into one horizontal row. */
export function DataTableToolbar<TData extends RowData>({
  table,
  title,
  description,
  search,
  columnVisibility = false,
  filters,
  actions,
  className,
}: DataTableToolbarProps<TData>) {
  const hasControls = Boolean(filters || actions || search || columnVisibility)

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-3 border-b bg-card p-4",
        className
      )}
    >
      {/* Table information */}
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>

        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>

      {/* Controls use the full available width and wrap independently. */}
      {hasControls && (
        <div className="flex w-full min-w-0 flex-col gap-2">
          {/* Search stays easy to reach on narrow screens. */}
          {search && (
            <DataTableSearch
              value={search.value}
              onChange={search.onChange}
              placeholder={search.placeholder}
              className={cn("w-full sm:w-64", search.className)}
            />
          )}

          <div className="flex w-full min-w-0 flex-wrap items-center gap-2">
            {/* Filters can wrap across multiple rows instead of overflowing. */}
            {filters && (
              <div className="flex max-w-full min-w-0 flex-1 flex-wrap items-center gap-2 [&>*]:max-w-full">
                {filters}
              </div>
            )}

            {/* Utility controls and custom actions remain grouped at the end. */}
            {(columnVisibility || actions) && (
              <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2 sm:ml-auto">
                {columnVisibility && (
                  <DataTableColumnVisibility table={table} />
                )}
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
