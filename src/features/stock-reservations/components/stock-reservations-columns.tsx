"use client"

import Link from "next/link"
import { useState } from "react"
import { createColumnHelper } from "@tanstack/react-table"
import { ExternalLink, RotateCcw } from "lucide-react"

import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"
import { toast } from "sonner"
import type { StockReservation } from "../types/stock-reservation.types"
import { CustomerViewDialog } from "@/features/customers/components/customer-view-dialog"
import type { Customer } from "@/features/customers/types/customers.types"
import { useReleaseStockReservationMutation } from "../api/stock-reservations.api"

const helper = createColumnHelper<DataTableFeatures, StockReservation>()

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

const statusVariant = {
  ACTIVE: "default",
  CONSUMED: "secondary",
  EXPIRED: "outline",
  RELEASED: "destructive",
} as const

export const stockReservationColumns = helper.columns([
  helper.accessor("id", {
    header: "Reservation",
    cell: ({ row }) => (
      <div className="min-w-0">
        <p
          className="max-w-40 truncate font-mono text-xs"
          title={row.original.id}
        >
          {row.original.id}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatDate(row.original.createdAt)}
        </p>
      </div>
    ),
  }),
  helper.accessor("customer.name", {
    id: "customer",
    header: "Customer",
    cell: ({ row }) => (
      <ReservationCustomerCell customer={row.original.customer} />
    ),
  }),
  helper.display({
    id: "items",
    header: "Reserved items",
    cell: ({ row }) => (
      <div className="min-w-0 space-y-1">
        {row.original.items.slice(0, 2).map((item) => (
          <div
            key={item.id}
            className="flex min-w-0 flex-col items-start gap-0.5 text-sm"
          >
            <Link
              href={`/dashboard/products/${item.productId}`}
              className="max-w-full font-medium wrap-break-word text-primary hover:underline"
              title={item.productName}
            >
              {item.productName}
            </Link>
            <span className="max-w-full text-xs break-all text-muted-foreground">
              {item.variantSku ? `${item.variantSku} · ` : ""}Qty:{" "}
              {item.quantity}
            </span>
          </div>
        ))}
        {row.original.items.length > 2 && (
          <p className="text-xs text-muted-foreground">
            +{row.original.items.length - 2} more item(s)
          </p>
        )}
      </div>
    ),
  }),
  helper.display({
    id: "order",
    header: "Order",
    cell: ({ row }) =>
      row.original.order ? (
        <Link
          href={`/dashboard/orders/${row.original.order.id}`}
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          {row.original.order.orderNumber}
          <ExternalLink className="size-3" />
        </Link>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  }),
  helper.accessor("status", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ getValue }) => {
      const status = getValue()
      return <Badge variant={statusVariant[status]}>{status}</Badge>
    },
  }),
  helper.accessor("expiresAt", {
    header: "Expires",
    cell: ({ row }) => (
      <span className="text-sm whitespace-nowrap text-muted-foreground">
        {row.original.status === "ACTIVE"
          ? formatDate(row.original.expiresAt)
          : "—"}
      </span>
    ),
  }),
  helper.display({
    id: "actions",
    header: () => <div className="text-right">Actions</div>,
    cell: ({ row }) => <ReservationActions reservation={row.original} />,
  }),
])

function ReservationCustomerCell({
  customer,
}: {
  customer: StockReservation["customer"]
}) {
  const [isOpen, setIsOpen] = useState(false)
  const customerDetails = {
    ...customer,
    phone: null,
    avatarUrl: null,
    publicId: null,
    status: "ACTIVE",
    isVerified: false,
    lastLoginAt: null,
    createdAt: "",
    updatedAt: "",
  } as Customer

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex min-w-0 flex-col items-start text-left"
        aria-label={`View details for ${customer.name}`}
      >
        <span className="max-w-full truncate font-medium text-primary hover:underline">
          {customer.name}
        </span>
        <span className="max-w-full truncate text-xs text-muted-foreground">
          {customer.email}
        </span>
      </button>
      <CustomerViewDialog
        customer={customerDetails}
        open={isOpen}
        onOpenChange={setIsOpen}
      />
    </>
  )
}

function ReservationActions({
  reservation,
}: {
  reservation: StockReservation
}) {
  const canUpdate = usePermission().has(Permission.STOCK_UPDATE)
  const [releaseReservation, { isLoading }] =
    useReleaseStockReservationMutation()
  if (!canUpdate || reservation.status !== "ACTIVE") return null

  const release = async () => {
    try {
      await releaseReservation(reservation.id).unwrap()
      toast.success("Reservation released and stock restored.")
    } catch {
      toast.error("Unable to release this reservation.")
    }
  }

  return (
    <div className="flex justify-end">
      <Button
        variant="outline"
        size="sm"
        onClick={release}
        disabled={isLoading}
      >
        <RotateCcw className="size-4" />
        Release
      </Button>
    </div>
  )
}
