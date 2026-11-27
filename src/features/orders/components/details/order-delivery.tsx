import { MapPin } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Order } from "../../types/order.types"

export function OrderDelivery({ order }: { order: Order }) {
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
