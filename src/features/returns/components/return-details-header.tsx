import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { OrderReturn } from "../types/return.types"
import { formatReturnDate } from "./return-details.utils"

const statusVariant = {
  PENDING: "outline",
  APPROVED: "default",
  PARTIALLY_PAID: "secondary",
  REJECTED: "destructive",
  COMPLETED: "default",
} as const

export function ReturnDetailsHeader({ data }: { data: OrderReturn }) {
  const returnedQuantity = data.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div>
        <p className="text-sm text-muted-foreground">
          Requested {formatReturnDate(data.createdAt)} · Updated{" "}
          {formatReturnDate(data.updatedAt)}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant={statusVariant[data.status]}>
            {data.status.replaceAll("_", " ")}
          </Badge>
          <Badge variant="outline">Order {data.order.orderNumber}</Badge>
          <Button asChild variant="link" size="sm" className="h-auto p-0">
            <Link href={`/dashboard/orders/${data.order.id}`}>
              View original order
            </Link>
          </Button>
        </div>
      </div>
      <div className="text-left sm:text-right">
        <p className="text-xs text-muted-foreground">Returned quantity</p>
        <p className="text-2xl font-semibold tabular-nums">
          {returnedQuantity}
        </p>
      </div>
    </div>
  )
}
