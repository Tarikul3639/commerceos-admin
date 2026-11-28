import { MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { OrderReturn } from "../types/return.types"
import { formatReturnCurrency, formatReturnDate } from "./return-details.utils"

function ReturnReason({
  title,
  reason,
  destructive = false,
}: {
  title: string
  reason: string
  destructive?: boolean
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p
          className={`text-sm leading-relaxed whitespace-pre-wrap ${destructive ? "text-destructive" : ""}`}
        >
          {reason}
        </p>
      </CardContent>
    </Card>
  )
}

function OriginalOrderItems({ data }: { data: OrderReturn }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Original order items</CardTitle>
        <CardDescription>
          All line items recorded when the original order was placed.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="divide-y">
          {data.order.items?.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium">{item.productName}</p>
                <p className="text-xs text-muted-foreground">
                  {[item.variantColor, item.variantSize]
                    .filter(Boolean)
                    .join(" / ") || "Standard"}
                  {item.variantSku ? ` · SKU: ${item.variantSku}` : ""}
                </p>
              </div>
              <p className="text-sm tabular-nums sm:text-right">
                {item.quantity} × {formatReturnCurrency(item.unitPrice)}{" "}
                <span className="font-medium">
                  = {formatReturnCurrency(item.subtotal)}
                </span>
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function DeliveryInformation({ data }: { data: OrderReturn }) {
  const order = data.order
  const address = [
    order.shippingAddressLine,
    order.shippingArea,
    order.shippingDistrictCity,
    order.shippingPostalCode,
    order.shippingCountry,
  ]
    .filter(Boolean)
    .join(", ")

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Delivery information</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Recipient</p>
          <p className="text-sm font-medium">
            {order.shippingRecipientName || "Not provided"}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Contact number</p>
          <p className="text-sm font-medium">
            {order.shippingPhone || "Not provided"}
          </p>
        </div>
        <div className="space-y-1 sm:col-span-2">
          <p className="text-xs text-muted-foreground">Shipping address</p>
          <p className="text-sm leading-6">
            {address ||
              "No delivery address snapshot was saved for this order."}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function PaymentTransactions({ data }: { data: OrderReturn }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Payment transactions</CardTitle>
        <CardDescription>
          Recorded payment and refund transactions for the original order. This
          return workflow does not automatically issue a refund.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data.order.payments.length ? (
          <div className="divide-y">
            {data.order.payments.map((payment) => (
              <div
                key={payment.id}
                className="space-y-2 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">
                    {payment.type} · {payment.method} ({payment.provider})
                  </p>
                  <Badge
                    variant={
                      payment.status === "PAID" || payment.status === "REFUNDED"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {payment.status}
                  </Badge>
                </div>
                <div className="grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p>
                      {payment.currency}{" "}
                      {formatReturnCurrency(payment.amount).replace("৳", "")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Transaction ID
                    </p>
                    <p className="break-all">{payment.transactionId || "—"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Recorded</p>
                    <p>{formatReturnDate(payment.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Notes</p>
                    <p>{payment.notes || "—"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No payment transactions recorded.
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export function ReturnOrderInformation({ data }: { data: OrderReturn }) {
  return (
    <>
      {data.reason && (
        <ReturnReason title="Customer reason" reason={data.reason} />
      )}
      {data.rejectionReason && (
        <ReturnReason
          title="Rejection reason"
          reason={data.rejectionReason}
          destructive
        />
      )}
      <OriginalOrderItems data={data} />
      <DeliveryInformation data={data} />
      <PaymentTransactions data={data} />
    </>
  )
}
