"use client"

import Link from "next/link"
import { Download, ExternalLink } from "lucide-react"
import { createColumnHelper } from "@tanstack/react-table"

import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { DocumentListItem } from "../api/documents.api"

const helper = createColumnHelper<DataTableFeatures, DocumentListItem>()

const labels: Record<DocumentListItem["type"], string> = {
  INVOICE: "Invoice",
  PACKING_SLIP: "Packing slip",
  SHIPPING_LABEL: "Shipping label",
  DELIVERY_SLIP: "Delivery slip",
  PAYMENT_RECEIPT: "Payment receipt",
  RETURN_SLIP: "Return slip",
  REFUND_RECEIPT: "Refund receipt",
}

function documentActionUrl(id: string, action: "preview" | "download") {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? ""
  return `${baseUrl}/documents/${encodeURIComponent(id)}/${action}`
}

export const documentColumns = helper.columns([
  helper.accessor("documentNumber", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Document" />
    ),
    cell: ({ row }) => (
      <div className="min-w-0 space-y-1 py-1">
        <p className="text-sm font-medium">{labels[row.original.type]}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {row.original.documentNumber}
        </p>
      </div>
    ),
    minSize: 210,
  }),
  helper.accessor("order.orderNumber", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Order" />
    ),
    cell: ({ row }) => (
      <div className="space-y-1 py-1">
        <Link
          href={`/dashboard/orders/${row.original.order.id}`}
          className="text-sm font-medium hover:underline"
        >
          {row.original.order.orderNumber}
        </Link>
        <p className="text-xs text-muted-foreground">
          {row.original.order.customer?.name ?? "Guest customer"}
        </p>
      </div>
    ),
    minSize: 160,
  }),
  helper.display({
    id: "customer",
    header: "Customer",
    cell: ({ row }) => (
      <div className="space-y-1 py-1 text-sm">
        <p>{row.original.order.customer?.email ?? "—"}</p>
        <p className="text-xs text-muted-foreground">
          {row.original.order.customer?.phone ?? ""}
        </p>
      </div>
    ),
    minSize: 190,
  }),
  helper.accessor("status", {
    header: "Status",
    cell: ({ row }) => (
      <div className="space-y-1 py-1">
        <Badge
          variant={
            row.original.status === "GENERATED"
              ? "default"
              : row.original.status === "FAILED"
                ? "destructive"
                : "secondary"
          }
        >
          {row.original.status.toLowerCase()}
        </Badge>
        <p className="text-xs text-muted-foreground">
          Version {row.original.version}
        </p>
      </div>
    ),
    minSize: 110,
  }),
  helper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Generated" />
    ),
    cell: ({ row }) => (
      <div className="space-y-1 py-1 text-sm">
        <p>
          {new Date(
            row.original.generatedAt ?? row.original.createdAt
          ).toLocaleDateString()}
        </p>
        <p className="text-xs text-muted-foreground">
          {new Date(
            row.original.generatedAt ?? row.original.createdAt
          ).toLocaleTimeString()}
          {row.original.fileSize
            ? ` · ${(Number(row.original.fileSize) / 1024).toFixed(1)} KB`
            : ""}
        </p>
      </div>
    ),
  }),
  helper.display({
    id: "actions",
    header: () => <div className="text-center">Actions</div>,
    cell: ({ row }) => {
      const document = row.original
      return (
        <div className="flex items-center justify-end gap-1">
          <Button
            asChild
            size="sm"
            variant="outline"
            title="Open order details"
          >
            <Link href={`/dashboard/orders/${document.order.id}`}>
              <ExternalLink className="size-4" />
              Order
            </Link>
          </Button>
          {document.status === "GENERATED" && (
            <>
              <Button
                asChild
                size="sm"
                variant="outline"
                title="Preview document"
              >
                <a
                  href={documentActionUrl(document.id, "preview")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Preview
                </a>
              </Button>
              <Button
                asChild
                size="icon-sm"
                variant="ghost"
                title="Download document"
              >
                <a href={documentActionUrl(document.id, "download")}>
                  <Download className="size-4" />
                </a>
              </Button>
            </>
          )}
        </div>
      )
    },
    minSize: 210,
  }),
])
