import { Clock3, UserRound } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Order } from "../../types/order.types"

const currency = (value: string | number) =>
  `৳${Number(value).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function CustomerCard({ order }: { order: Order }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <UserRound className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Customer</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm font-medium">
            {order.customer?.name || "Guest customer"}
          </p>
          <p className="text-sm break-all text-muted-foreground">
            {order.customer?.email || "Not available"}
          </p>
        </div>
        <Separator />
        <div className="space-y-1 text-sm">
          <p className="text-xs text-muted-foreground">Phone</p>
          <p>{order.customer?.phone || "Not provided"}</p>
        </div>
        <div className="space-y-1 text-sm">
          <p className="text-xs text-muted-foreground">Created by</p>
          <p>{order.user?.name || "Storefront checkout"}</p>
          {order.user?.email && (
            <p className="text-xs text-muted-foreground">{order.user.email}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function PriceSummary({ order }: { order: Order }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Price summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between gap-3 text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="tabular-nums">{currency(order.subtotal)}</span>
        </div>
        {Number(order.discount) > 0 && (
          <div className="flex justify-between gap-3 text-sm">
            <span className="text-muted-foreground">
              Discount{order.discountCode ? ` (${order.discountCode})` : ""}
            </span>
            <span className="tabular-nums">−{currency(order.discount)}</span>
          </div>
        )}
        {Number(order.tax) > 0 && (
          <div className="flex justify-between gap-3 text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span className="tabular-nums">{currency(order.tax)}</span>
          </div>
        )}
        <Separator />
        <div className="flex items-center justify-between gap-3">
          <span className="font-medium">Total</span>
          <span className="text-lg font-semibold tabular-nums">
            {currency(order.total)}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Values are taken from the order record and do not change with current
          product pricing.
        </p>
      </CardContent>
    </Card>
  )
}

function OrderTimestamps({ order }: { order: Order }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Clock3 className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Timestamps</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-xs text-muted-foreground">Order placed</p>
          <p>{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Last updated</p>
          <p>{new Date(order.updatedAt).toLocaleString()}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function OrderSidebar({ order }: { order: Order }) {
  return (
    <aside className="space-y-6">
      <CustomerCard order={order} />
      <PriceSummary order={order} />
      <OrderTimestamps order={order} />
    </aside>
  )
}
