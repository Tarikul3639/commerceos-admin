import { Check, Clock3, Package, UserRound } from "lucide-react"

import { PaymentStatusBadge } from "@/components/shared/payment-status-badge"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { OrderReturn } from "../types/return.types"
import { formatReturnCurrency, formatReturnDate } from "./return-details.utils"

function CustomerRequestCard({ data }: { data: OrderReturn }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <UserRound className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Customer & request</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm font-medium">
            {data.order.customer.name || "Guest customer"}
          </p>
          <p className="text-sm break-all text-muted-foreground">
            {data.order.customer.email || "Email not available"}
          </p>
        </div>
        <Separator />
        <div className="space-y-1 text-sm">
          <p className="text-xs text-muted-foreground">Phone</p>
          <p>{data.order.customer.phone || "Not provided"}</p>
        </div>
        <div className="space-y-1 text-sm">
          <p className="text-xs text-muted-foreground">Created by</p>
          <p>{data.createdBy.name}</p>
          <p className="text-xs text-muted-foreground">
            {data.createdBy.email}
          </p>
        </div>
        <div className="space-y-1 text-sm">
          <p className="text-xs text-muted-foreground">Requested on</p>
          <p>{formatReturnDate(data.createdAt)}</p>
        </div>
        <div className="space-y-1 text-sm">
          <p className="text-xs text-muted-foreground">Last updated</p>
          <p>{formatReturnDate(data.updatedAt)}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function OriginalOrderSummary({ data }: { data: OrderReturn }) {
  const order = data.order
  const returnedValue = data.items.reduce(
    (sum, item) => sum + Number(item.orderItem.unitPrice) * item.quantity,
    0
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Original order summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between gap-3 text-sm">
          <span className="text-muted-foreground">Order status</span>
          <Badge
            variant={order.status === "CANCELLED" ? "destructive" : "secondary"}
          >
            {order.status.replaceAll("_", " ")}
          </Badge>
        </div>
        <div className="flex justify-between gap-3 text-sm">
          <span className="text-muted-foreground">Payment status</span>
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
        <Separator />
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatReturnCurrency(order.subtotal)}</span>
          </div>
          {Number(order.promoDiscount) > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Product discount</span>
              <span>−{formatReturnCurrency(order.promoDiscount)}</span>
            </div>
          )}
          {Number(order.discount) > 0 && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Coupon discount
                {order.discountCode ? ` (${order.discountCode})` : ""}
              </span>
              <span>−{formatReturnCurrency(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>{formatReturnCurrency(order.shippingFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tax</span>
            <span>{formatReturnCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between border-t pt-2 font-semibold">
            <span>Order total</span>
            <span>{formatReturnCurrency(order.total)}</span>
          </div>
        </div>
        <div className="rounded-md bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">
            Estimated returned merchandise value
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums">
            {formatReturnCurrency(returnedValue)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Based on original unit prices × return quantities; this is not a
            confirmed refund amount.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function DecisionHistory({ data }: { data: OrderReturn }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Clock3 className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Decision history</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <HistoryEntry
          icon={<Package className="size-3" />}
          title="Return requested"
          date={data.createdAt}
          actor={data.createdBy.name}
        />
        {data.approvedAt && (
          <HistoryEntry
            icon={<Check className="size-3" />}
            title="Approved"
            date={data.approvedAt}
            actor={data.approvedBy?.name}
          />
        )}
        {data.rejectedAt && (
          <HistoryEntry
            icon={<Clock3 className="size-3" />}
            title="Rejected"
            date={data.rejectedAt}
            actor={data.rejectedBy?.name}
            destructive
          />
        )}
        {data.completedAt && (
          <HistoryEntry
            icon={<Check className="size-3" />}
            title="Completed"
            date={data.completedAt}
            actor={data.completedBy?.name}
          />
        )}
      </CardContent>
    </Card>
  )
}

function HistoryEntry({
  icon,
  title,
  date,
  actor,
  destructive = false,
}: {
  icon: React.ReactNode
  title: string
  date: string
  actor?: string
  destructive?: boolean
}) {
  return (
    <div className="flex gap-3">
      <span
        className={`mt-1 flex size-6 shrink-0 items-center justify-center rounded-full ${destructive ? "bg-destructive/10 text-destructive" : "bg-muted"}`}
      >
        {icon}
      </span>
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">
          {formatReturnDate(date)} · {actor || "—"}
        </p>
      </div>
    </div>
  )
}

export function ReturnSidebar({ data }: { data: OrderReturn }) {
  return (
    <aside className="space-y-6">
      <CustomerRequestCard data={data} />
      <OriginalOrderSummary data={data} />
      <DecisionHistory data={data} />
    </aside>
  )
}
