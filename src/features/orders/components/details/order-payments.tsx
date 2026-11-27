import { CreditCard } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { OrderPayment } from "../../types/order.types"

export function OrderPayments({ payments }: { payments: OrderPayment[] }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <CreditCard className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Payment transactions</CardTitle>
        </div>
        <CardDescription>
          Payment status is managed by the payment provider and verified payment
          events.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {payments.length ? (
          <div className="divide-y">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="space-y-2 py-3 first:pt-0 last:pb-0"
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
                    <span className="text-muted-foreground">Amount: </span>
                    {payment.currency}{" "}
                    {Number(payment.amount).toLocaleString("en-BD")}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Type: </span>
                    {payment.type}
                  </p>
                  <p className="break-all">
                    <span className="text-muted-foreground">Transaction: </span>
                    {payment.transactionId || "Not available"}
                  </p>
                  <p>
                    <span className="text-muted-foreground">Date: </span>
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
          <p className="text-sm text-muted-foreground">
            No payment transaction recorded.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
