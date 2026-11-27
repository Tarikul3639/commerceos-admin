import { Check, QuestionMark } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { OrderStatus } from "../../types/order.types"

const stages: Exclude<OrderStatus, "CANCELLED">[] = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
]
const labels: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
}

function ProgressSteps({
  status,
}: {
  status: Exclude<OrderStatus, "CANCELLED">
}) {
  const activeIndex = stages.indexOf(status)
  return (
    <ol className="grid grid-cols-2 gap-4 sm:grid-cols-5">
      {stages.map((stage, index) => {
        const complete = index < activeIndex
        const active = index === activeIndex
        const finished = complete || (active && stage === "DELIVERED")
        return (
          <li
            key={stage}
            className="relative flex items-center gap-3 sm:flex-col sm:items-center sm:gap-0 sm:text-center"
          >
            <span
              className={[
                "z-10 flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                finished
                  ? "border-primary bg-primary text-primary-foreground"
                  : active
                    ? "border-primary bg-background text-primary"
                    : "border-border bg-muted text-muted-foreground",
              ].join(" ")}
            >
              {finished ? (
                <Check className="size-4" />
              ) : active ? (
                <QuestionMark className="size-4" />
              ) : (
                index + 1
              )}
            </span>
            <div className="pt-1 sm:mt-2 sm:pt-0">
              <p
                className={`text-sm font-medium ${active || complete ? "text-foreground" : "text-muted-foreground"}`}
              >
                {labels[stage]}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {active ? "Current stage" : complete ? "Completed" : "Upcoming"}
              </p>
            </div>
            {index < stages.length - 1 && (
              <span
                className={`absolute top-4 left-[calc(50%+1rem)] z-0 hidden h-px w-[calc(100%-1rem)] sm:block ${index < activeIndex ? "bg-primary" : "bg-border"}`}
              />
            )}
          </li>
        )
      })}
    </ol>
  )
}

export function OrderProgress({ status }: { status: OrderStatus }) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Order progress</CardTitle>
        <CardDescription>
          Fulfilment stages can be corrected if an update was made by mistake.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {status === "CANCELLED" ? (
          <div className="flex items-center gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-4">
            <Badge variant="destructive">Cancelled</Badge>
            <p className="text-sm text-muted-foreground">
              This order was cancelled. Its previous fulfilment stage remains in
              the activity history.
            </p>
          </div>
        ) : (
          <ProgressSteps status={status} />
        )}
      </CardContent>
    </Card>
  )
}
