"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { PageContainer } from "@/components/layout/page-container"
import { Badge } from "@/components/ui/badge"
import { PaymentStatusBadge } from "@/components/shared/payment-status-badge"
import { Button } from "@/components/ui/button"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"

import { useGetOrderQuery } from "../../api/orders.api"
import { OrderStatusActions } from "../list/order-status-actions"
import type { Order, OrderStatus } from "../../types/order.types"
import { OrderActivity } from "./order-activity"
import { OrderDelivery } from "./order-delivery"
import { OrderItems } from "./order-items"
import { OrderPayments } from "./order-payments"
import { OrderProgress } from "./order-progress"
import { OrderSidebar } from "./order-sidebar"
import { OrderDocuments } from "./order-documents"

const statusLabels: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
}
const currency = (value: string | number) =>
  `৳${Number(value).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function OrderHeader({ order }: { order: Order }) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div>
        <p className="text-sm text-muted-foreground">
          Placed {new Date(order.createdAt).toLocaleString()}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge
            variant={order.status === "CANCELLED" ? "destructive" : "secondary"}
          >
            {statusLabels[order.status]}
          </Badge>
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>
      <div className="text-left sm:text-right">
        <p className="text-xs text-muted-foreground">Order total</p>
        <p className="text-2xl font-semibold tabular-nums">
          {currency(order.total)}
        </p>
      </div>
    </div>
  )
}

// Composes the operational order view, including fulfillment, payments and document management.
export function OrderDetailsContent() {
  const params = useParams<{ id: string }>()
  const canRead = usePermission().has(Permission.ORDER_READ)
  const canUpdate = usePermission().has(Permission.ORDER_UPDATE)
  const {
    currentData: order,
    isLoading,
    isError,
  } = useGetOrderQuery(params.id, { skip: !canRead })

  return (
    <PageContainer
      access={canRead}
      accessFallback={<UnauthorizedContent />}
      title={order?.orderNumber ?? "Order details"}
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Orders", href: "/dashboard/orders" },
        { label: order?.orderNumber ?? "Details" },
      ]}
      pageHeaderAction={
        <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row sm:items-center">
          <Button asChild variant="outline" size="sm" title="Back to orders">
            <Link href="/dashboard/orders">
              <ArrowLeft className="size-4" />
              Back to orders
            </Link>
          </Button>
          {order && (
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
            />
          )}
        </div>
      }
    >
      {isLoading ? (
        <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          Loading order details...
        </div>
      ) : isError || !order ? (
        <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-6 text-sm text-destructive">
          Unable to load this order. It may have been removed or you may not
          have permission to view it.
        </div>
      ) : (
        <div className="space-y-6">
          <OrderHeader order={order} />
          {order.status === "CANCELLED" && order.cancellationReason && (
            <section className="space-y-1 rounded-md bg-muted/50 px-4 py-3">
              <h2 className="text-sm font-semibold">Cancellation reason</h2>
              <p className="text-sm whitespace-pre-wrap text-muted-foreground">
                {order.cancellationReason}
              </p>
            </section>
          )}
          <OrderProgress status={order.status} />
          <OrderDocuments
            orderId={order.id}
            payments={order.payments}
            canUpdate={canUpdate}
          />
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 space-y-6">
              <OrderItems items={order.items} />
              <OrderDelivery order={order} />
              <OrderPayments payments={order.payments} canUpdate={canUpdate} />
              <OrderActivity orderId={order.id} />
            </div>
            <OrderSidebar order={order} />
          </div>
        </div>
      )}
    </PageContainer>
  )
}
