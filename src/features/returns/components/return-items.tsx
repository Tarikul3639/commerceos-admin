import { Package } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { OrderReturnItem } from "../types/return.types"
import { formatReturnCurrency } from "./return-details.utils"

export function ReturnItems({ items }: { items: OrderReturnItem[] }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Package className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">
            Returned items ({items.length})
          </CardTitle>
        </div>
        <CardDescription>
          Product snapshots, quantities and item-level reasons from the original
          order.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-0">
          <div className="hidden grid-cols-[minmax(0,1fr)_70px_110px_120px] gap-3 border-b pb-2 text-xs font-medium text-muted-foreground sm:grid">
            <span>Product</span>
            <span className="text-right">Return qty</span>
            <span className="text-right">Unit price</span>
            <span className="text-right">Return value</span>
          </div>
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-2 border-b py-4 last:border-0 sm:grid-cols-[minmax(0,1fr)_70px_110px_120px] sm:items-center sm:gap-3"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium">
                  {item.orderItem.productName || item.orderItem.product.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {[item.orderItem.variantColor, item.orderItem.variantSize]
                    .filter(Boolean)
                    .join(" / ") || "Standard"}
                  {item.orderItem.variantSku
                    ? ` · SKU: ${item.orderItem.variantSku}`
                    : ""}
                </p>
                <p className="text-xs text-muted-foreground">
                  Ordered {item.orderItem.quantity} · Unit price{" "}
                  {formatReturnCurrency(item.orderItem.unitPrice)}
                </p>
                {item.reason && (
                  <p className="text-sm whitespace-pre-wrap text-muted-foreground">
                    {item.reason}
                  </p>
                )}
              </div>
              <div className="flex justify-between text-sm sm:block sm:text-right">
                <span className="text-xs text-muted-foreground sm:hidden">
                  Return qty
                </span>
                {item.quantity}
              </div>
              <div className="flex justify-between text-sm sm:block sm:text-right">
                <span className="text-xs text-muted-foreground sm:hidden">
                  Unit price
                </span>
                {formatReturnCurrency(item.orderItem.unitPrice)}
              </div>
              <div className="flex justify-between text-sm font-medium sm:block sm:text-right">
                <span className="text-xs text-muted-foreground sm:hidden">
                  Return value
                </span>
                {formatReturnCurrency(
                  Number(item.orderItem.unitPrice) * item.quantity
                )}
              </div>
            </div>
          ))}
          {!items.length && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No returned items recorded.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
