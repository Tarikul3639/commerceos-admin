"use client"

import { useState } from "react"
import { createColumnHelper } from "@tanstack/react-table"
import { Eye, XCircle } from "lucide-react"
import { toast } from "sonner"

import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import { ConfirmDialog } from "@/components/dialogs/confirm-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Permission } from "@/config/permissions.config"
import { usePermission } from "@/hooks/use-permission"

import type { Order, OrderStatus } from "../types/order.types"
import {
  useCancelOrderMutation,
  useGetOrderQuery,
  useUpdateOrderStatusMutation,
} from "../api/orders.api"

const helper = createColumnHelper<DataTableFeatures, Order>()

const orderStatusVariant: Record<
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
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  helper.accessor((row) => row.customer?.name ?? "Guest", {
    id: "customer",
    header: "Customer",
    cell: ({ getValue }) => <span className="truncate">{getValue()}</span>,
  }),
  helper.accessor("items", {
    header: "Items",
    cell: ({ getValue }) => (
      <span>
        {getValue().reduce((total, item) => total + item.quantity, 0)}
      </span>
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
    cell: ({ getValue }) => (
      <Badge
        variant={
          getValue() === "PAID"
            ? "default"
            : getValue() === "FAILED"
              ? "destructive"
              : "outline"
        }
      >
        {getValue()}
      </Badge>
    ),
  }),
  helper.accessor("status", {
    header: "Order status",
    cell: ({ getValue }) => (
      <Badge variant={orderStatusVariant[getValue()]}>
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
    size: 150,
    minSize: 150,
    maxSize: 150,
    cell: ({ row }) => <OrderActionsCell order={row.original} />,
  }),
])

function OrderActionsCell({ order }: { order: Order }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const canUpdate = usePermission().has(Permission.ORDER_UPDATE)
  const { data: details, isLoading } = useGetOrderQuery(order.id, {
    skip: !detailsOpen,
  })
  const [updateStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation()
  const [cancelOrder, { isLoading: isCancelling }] = useCancelOrderMutation()

  const nextStatus: Partial<
    Record<OrderStatus, Exclude<OrderStatus, "CANCELLED">>
  > = {
    PENDING: "CONFIRMED",
    CONFIRMED: "PROCESSING",
    PROCESSING: "SHIPPED",
    SHIPPED: "DELIVERED",
  }

  const handleStatusChange = async (status: string) => {
    if (!canUpdate) return

    try {
      await updateStatus({
        id: order.id,
        data: { status: status as Exclude<OrderStatus, "CANCELLED"> },
      }).unwrap()
      toast.success("Order status updated")
    } catch {
      toast.error("Unable to update order status")
    }
  }

  const handleCancel = async () => {
    if (!canUpdate) return

    try {
      await cancelOrder({ id: order.id }).unwrap()
      toast.success("Order cancelled and stock restored")
      setCancelOpen(false)
    } catch {
      toast.error("Unable to cancel order")
    }
  }

  return (
    <div className="flex items-center justify-center gap-1">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="View order"
        onClick={() => setDetailsOpen(true)}
      >
        <Eye className="size-4" />
      </Button>

      {canUpdate &&
        order.status !== "CANCELLED" &&
        order.status !== "SHIPPED" &&
        order.status !== "DELIVERED" && (
          <>
            <Select
              value={order.status}
              onValueChange={handleStatusChange}
              disabled={isUpdating}
            >
              <SelectTrigger className="h-8 w-[122px] text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {nextStatus[order.status] && (
                  <SelectItem value={nextStatus[order.status]!}>
                    Mark {nextStatus[order.status]!.toLowerCase()}
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            {order.paymentStatus !== "PAID" && (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Cancel order"
                className="text-destructive hover:text-destructive"
                onClick={() => setCancelOpen(true)}
              >
                <XCircle className="size-4" />
              </Button>
            )}
          </>
        )}

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="flex max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-3xl flex-col gap-0 overflow-hidden p-0 sm:max-h-[calc(100dvh-2rem)]">
          <DialogHeader className="shrink-0 border-b px-4 py-4 pr-12 sm:px-6">
            <DialogTitle className="text-base sm:text-lg">
              Order {order.orderNumber}
            </DialogTitle>
            <DialogDescription>
              Placed {new Date(order.createdAt).toLocaleString()}
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
            {isLoading ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                Loading order details...
              </p>
            ) : details ? (
              <>
                <section className="grid gap-3 rounded-lg border p-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Order status
                    </p>
                    <Badge
                      className="mt-1"
                      variant={orderStatusVariant[details.status]}
                    >
                      {details.status.replaceAll("_", " ")}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Payment</p>
                    <Badge
                      className="mt-1"
                      variant={
                        details.paymentStatus === "PAID"
                          ? "default"
                          : details.paymentStatus === "FAILED"
                            ? "destructive"
                            : "outline"
                      }
                    >
                      {details.paymentStatus.replaceAll("_", " ")}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Last updated
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {new Date(details.updatedAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Total quantity
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {details.items.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                      )}{" "}
                      items
                    </p>
                  </div>
                </section>

                <section className="space-y-2">
                  <h3 className="text-sm font-semibold">
                    Customer information
                  </h3>
                  <div className="grid gap-x-6 gap-y-3 rounded-lg border p-3 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Name</p>
                      <p className="mt-1 text-sm font-medium">
                        {details.customer.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="mt-1 text-sm font-medium break-all">
                        {details.customer.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="mt-1 text-sm font-medium">
                        {details.customer.phone || "Not provided"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Created by
                      </p>
                      <p className="mt-1 text-sm font-medium">
                        {details.user.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {details.user.email}
                      </p>
                    </div>
                  </div>
                  {details.customer.addresses?.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground">
                        Saved addresses
                      </p>
                      <div className="divide-y rounded-lg border px-3">
                        {details.customer.addresses.map((address, index) => (
                          <div
                            key={index}
                            className="py-3 first:pt-3 last:pb-3"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-medium">
                                {address.recipientName} · {address.label}
                              </span>
                              {address.isDefault && (
                                <Badge variant="secondary">Default</Badge>
                              )}
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {address.addressLine}
                              {address.area ? ", " + address.area : ""},{" "}
                              {address.districtCity}
                              {address.postalCode
                                ? " - " + address.postalCode
                                : ""}
                              , {address.country}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {address.phone}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Saved customer addresses only; a delivery-address
                        snapshot is not stored on this order.
                      </p>
                    </div>
                  )}
                </section>

                <section className="space-y-2">
                  <h3 className="text-sm font-semibold">
                    Order items ({details.items.length})
                  </h3>
                  <div className="divide-y rounded-lg border px-3">
                    {details.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex min-w-0 flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {[item.variantColor, item.variantSize]
                              .filter(Boolean)
                              .join(" / ") || "Standard"}
                            {item.variantSku
                              ? " · SKU: " + item.variantSku
                              : ""}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center justify-between gap-4 text-sm sm:justify-end">
                          <span className="text-muted-foreground">
                            {item.quantity} × ৳
                            {Number(item.unitPrice).toLocaleString("en-BD")}
                          </span>
                          <span className="font-medium tabular-nums">
                            ৳{Number(item.subtotal).toLocaleString("en-BD")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-2">
                  <h3 className="text-sm font-semibold">Payment information</h3>
                  {details.payments?.length ? (
                    <div className="divide-y rounded-lg border px-3">
                      {details.payments.map((payment) => (
                        <div
                          key={payment.id}
                          className="space-y-2 py-3 first:pt-3 last:pb-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-medium">
                              {payment.method} · {payment.provider}
                            </p>
                            <Badge
                              variant={
                                payment.status === "PAID"
                                  ? "default"
                                  : payment.status === "FAILED"
                                    ? "destructive"
                                    : "outline"
                              }
                            >
                              {payment.status}
                            </Badge>
                          </div>
                          <div className="grid gap-2 text-sm sm:grid-cols-2">
                            <p>
                              <span className="text-muted-foreground">
                                Amount:{" "}
                              </span>
                              {payment.currency}{" "}
                              {Number(payment.amount).toLocaleString("en-BD")}
                            </p>
                            <p>
                              <span className="text-muted-foreground">
                                Type:{" "}
                              </span>
                              {payment.type}
                            </p>
                            <p className="break-all">
                              <span className="text-muted-foreground">
                                Transaction:{" "}
                              </span>
                              {payment.transactionId || "Not available"}
                            </p>
                            <p>
                              <span className="text-muted-foreground">
                                Date:{" "}
                              </span>
                              {new Date(payment.createdAt).toLocaleString()}
                            </p>
                          </div>
                          {payment.notes && (
                            <p className="text-xs text-muted-foreground">
                              {payment.notes}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
                      No payment transaction recorded.
                    </p>
                  )}
                </section>

                <section className="space-y-2 rounded-lg border p-3">
                  <h3 className="text-sm font-semibold">Order summary</h3>
                  <div className="grid gap-2 text-sm sm:grid-cols-2">
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>
                        ৳{Number(details.subtotal).toLocaleString("en-BD")}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">Discount</span>
                      <span>
                        −৳{Number(details.discount).toLocaleString("en-BD")}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-muted-foreground">Tax</span>
                      <span>
                        ৳{Number(details.tax).toLocaleString("en-BD")}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 border-t pt-2 font-semibold sm:border-t-0 sm:pt-0">
                      <span>Total</span>
                      <span>
                        ৳{Number(details.total).toLocaleString("en-BD")}
                      </span>
                    </div>
                  </div>
                </section>
              </>
            ) : (
              <p className="py-10 text-center text-sm text-muted-foreground">
                Order details could not be loaded.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel this order?"
        description="The order will be marked as cancelled and its reserved variant stock will be restored."
        confirmLabel="Cancel order"
        onConfirm={handleCancel}
        isLoading={isCancelling}
      />
    </div>
  )
}
