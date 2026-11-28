"use client"

import { createColumnHelper } from "@tanstack/react-table"

import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import { Badge } from "@/components/ui/badge"

import type { AbandonedCheckout } from "../types/checkout.types"
import { CheckoutDetailsDialog } from "./checkout-details-dialog"

const helper = createColumnHelper<DataTableFeatures, AbandonedCheckout>()

/** Presents abandoned attempts separately from paid and COD Orders. */
export const checkoutColumns = helper.columns([
  helper.accessor("customer.name", {
    header: "Customer",
    cell: ({ row }) => (
      <div className="min-w-36">
        <p className="font-medium">{row.original.customer.name}</p>
        <p className="text-xs text-muted-foreground">
          {row.original.customer.email}
        </p>
      </div>
    ),
  }),
  helper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <Badge variant={getValue() === "EXPIRED" ? "secondary" : "outline"}>
        {getValue().replaceAll("_", " ")}
      </Badge>
    ),
  }),
  helper.accessor("paymentMethod", {
    header: "Payment",
    cell: ({ getValue }) => getValue(),
  }),
  helper.accessor("total", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Total" />
    ),
    cell: ({ row }) => (
      <span className="tabular-nums">
        {new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: row.original.currency,
        }).format(Number(row.original.total))}
      </span>
    ),
  }),
  helper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Started" />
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
  helper.accessor("recoveryEmailSentAt", {
    header: "Recovery",
    cell: ({ getValue }) =>
      getValue() ? (
        <Badge variant="secondary">Sent</Badge>
      ) : (
        <Badge variant="outline">Not sent</Badge>
      ),
  }),
  helper.display({
    id: "actions",
    header: () => <div className="text-center">Details</div>,
    size: 90,
    minSize: 90,
    maxSize: 90,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <CheckoutDetailsDialog checkout={row.original} />
      </div>
    ),
  }),
])
