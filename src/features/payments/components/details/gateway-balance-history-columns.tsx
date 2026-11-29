"use client"

import { createColumnHelper } from "@tanstack/react-table"

import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import type { GatewayBalanceHistoryItem } from "../../types/gateway-balance.types"
import { formatGatewayAmount } from "../../types/gateway-balance.types"

const helper = createColumnHelper<
  DataTableFeatures,
  GatewayBalanceHistoryItem
>()

export const gatewayBalanceHistoryColumns = helper.columns([
  helper.accessor("fetchedAt", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Date" />
    ),
    cell: ({ getValue }) => (
      <span className="text-sm text-muted-foreground">
        {new Intl.DateTimeFormat(undefined, {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(getValue()))}
      </span>
    ),
  }),
  helper.accessor("currency", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Currency" />
    ),
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  helper.accessor("availableAmount", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Available" />
    ),
    cell: ({ getValue, row }) => (
      <span className="font-medium tabular-nums">
        {formatGatewayAmount(getValue(), row.original.currency)}
      </span>
    ),
  }),
  helper.accessor("pendingAmount", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Pending" />
    ),
    cell: ({ getValue, row }) => (
      <span className="tabular-nums">
        {formatGatewayAmount(getValue(), row.original.currency)}
      </span>
    ),
  }),
])
