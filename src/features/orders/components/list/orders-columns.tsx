"use client"

import Link from "next/link"
import { createColumnHelper } from "@tanstack/react-table"
import { Info } from "lucide-react"

import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import { Badge } from "@/components/ui/badge"
import { PaymentStatusBadge } from "@/components/shared/payment-status-badge"
import { Button } from "@/components/ui/button"

import type { Order, OrderStatus } from "../../types/order.types"
import { OrderStatusActions } from "./order-status-actions"

const helper = createColumnHelper<DataTableFeatures, Order>()
const statusVariant: Record<
  OrderStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  PENDING: "outline",
  CONFIRMED: "secondary",
  PROCESSING: "default",
  SHIPPED: "secondary",
  DELIVERED: "default",
  CANCELLED: "destructive",
}

export const orderColumns = helper.columns([
  helper.accessor("orderNumber", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Order ID" />
    ),
    cell: ({ getValue, row }) => (
      <Link
        href={`/dashboard/orders/${row.original.id}`}
        className="font-medium text-primary underline-offset-4 hover:underline"
        aria-label={`View order ${getValue()}`}
      >
        {getValue()}
      </Link>
    ),
  }),
  helper.accessor((row) => row.customer?.name ?? "Guest", {
    id: "customer",
    header: "Customer",
    cell: ({ getValue }) => <span className="truncate">{getValue()}</span>,
  }),
  helper.accessor("items", {
    header: "Items",
    cell: ({ getValue }) => (
      <span>{getValue().reduce((sum, item) => sum + item.quantity, 0)}</span>
    ),
  }),
  helper.accessor("total", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Total" />
    ),
    cell: ({ getValue }) => (
      <span className="font-medium tabular-nums">
        ৳
        {Number(getValue()).toLocaleString("en-BD", {
          maximumFractionDigits: 2,
        })}
      </span>
    ),
  }),
  helper.accessor("paymentStatus", {
    header: "Payment",
    cell: ({ getValue }) => <PaymentStatusBadge status={getValue()} />,
  }),
  helper.accessor("status", {
    header: "Order status",
    cell: ({ getValue }) => (
      <Badge variant={statusVariant[getValue()]}>
        {getValue().replaceAll("_", " ")}
      </Badge>
    ),
  }),
  helper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Placed" />
    ),
    cell: ({ getValue }) => (
      <span className="text-sm text-muted-foreground">
        {new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(
          new Date(getValue())
        )}
      </span>
    ),
  }),
  helper.display({
    id: "actions",
    header: () => <div className="text-center">Actions</div>,
    size: 104,
    minSize: 104,
    maxSize: 104,
    cell: ({ row }) => {
      const order = row.original
      return (
        <div className="flex items-center justify-center gap-1">
          <Button asChild variant="ghost" size="icon-sm">
            <Link
              href={`/dashboard/orders/${order.id}`}
              aria-label={`View order ${order.orderNumber}`}
              title="View order details"
            >
              <Info className="size-4" />
            </Link>
          </Button>
          <OrderStatusActions
            orderId={order.id}
            orderNumber={order.orderNumber}
            currentStatus={order.status}
            paymentStatus={order.paymentStatus}
            isCashOnDelivery={order.payments.some(
              (payment) =>
                payment.type === "PAYMENT" &&
                payment.provider === "MANUAL" &&
                payment.method === "CASH" &&
                payment.status === "PENDING"
            )}
            compact
          />
        </div>
      )
    },
  }),
])
