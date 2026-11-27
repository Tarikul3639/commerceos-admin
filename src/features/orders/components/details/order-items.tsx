import { Package } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { OrderItem } from "../../types/order.types"

const currency = (value: string | number) =>
  `৳${Number(value).toLocaleString("en-BD", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export function OrderItems({ items }: { items: OrderItem[] }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Package className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Items ({items.length})</CardTitle>
        </div>
        <CardDescription>
          All products and prices saved when this order was placed.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-0">
          <div className="hidden grid-cols-[minmax(0,1fr)_90px_130px_130px] gap-4 border-b pb-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Product</span>
            <span className="text-right">Quantity</span>
            <span className="text-right">Unit price</span>
            <span className="text-right">Line total</span>
          </div>
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-2 border-b py-4 last:border-0 sm:grid-cols-[minmax(0,1fr)_90px_130px_130px] sm:items-center sm:gap-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">
                  {item.product?.name ?? "Product no longer available"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {[item.variantColor, item.variantSize]
                    .filter(Boolean)
                    .join(" / ") || "Standard"}
                  {item.variantSku ? ` · SKU: ${item.variantSku}` : ""}
                </p>
              </div>
              <div className="flex justify-between text-sm sm:block sm:text-right">
                <span className="text-xs text-muted-foreground sm:hidden">
                  Quantity
                </span>
                <span>{item.quantity}</span>
              </div>
              <div className="flex justify-between text-sm sm:block sm:text-right">
                <span className="text-xs text-muted-foreground sm:hidden">
                  Unit price
                </span>
                <span className="tabular-nums">{currency(item.unitPrice)}</span>
              </div>
              <div className="flex justify-between text-sm font-medium sm:block sm:text-right">
                <span className="text-xs font-normal text-muted-foreground sm:hidden">
                  Line total
                </span>
                <span className="tabular-nums">{currency(item.subtotal)}</span>
              </div>
            </div>
          ))}
          {!items.length && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No items are recorded for this order.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
