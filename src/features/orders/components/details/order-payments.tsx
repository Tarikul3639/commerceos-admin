"use client"

import { useMemo, useState } from "react"
import { CreditCard, RotateCcw } from "lucide-react"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useCreateRefundMutation } from "@/features/payments/api/payments.api"
import type { OrderPayment } from "../../types/order.types"
import { OrderRefundDialog } from "./order-refund-dialog"

function formatAmount(currency: string, amount: number) {
  return `${currency} ${amount.toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

// Displays order transactions and keeps refund/receipt actions beside their source payments.
export function OrderPayments({
  payments,
  canUpdate = false,
}: {
  payments: OrderPayment[]
  canUpdate?: boolean
}) {
  const [selectedPayment, setSelectedPayment] = useState<OrderPayment | null>(
    null
  )
  const [cancellationReason, setCancellationReason] = useState("")
  const [createRefund, { isLoading }] = useCreateRefundMutation()

  const refundableAmounts = useMemo(() => {
    const amounts = new Map<string, number>()
    for (const payment of payments) {
      if (payment.type !== "REFUND" || !payment.originalPaymentId) continue
      if (payment.status !== "PAID" && payment.status !== "PENDING") continue
      amounts.set(
        payment.originalPaymentId,
        (amounts.get(payment.originalPaymentId) ?? 0) + Number(payment.amount)
      )
    }
    return amounts
  }, [payments])

  const closeDialog = () => {
    if (isLoading) return
    setSelectedPayment(null)
    setCancellationReason("")
  }

  const confirmRefund = async () => {
    if (!selectedPayment) return
    const reason = cancellationReason.trim()
    if (!reason || reason.length > 500) return

    const remaining =
      Number(selectedPayment.amount) -
      (refundableAmounts.get(selectedPayment.id) ?? 0)
    if (remaining <= 0) {
      toast.error("No refundable balance remains for this payment.")
      return
    }

    try {
      const result = await createRefund({
        paymentId: selectedPayment.id,
        amount: remaining.toFixed(2),
        cancellationReason: reason,
        notes: "Refund initiated from order details",
      }).unwrap()

      toast.success(
        result.status === "PAID"
          ? "Refund completed. The order will be cancelled once all payments are fully refunded."
          : result.status === "PENDING"
            ? "Refund submitted. The order will be cancelled after all refunds are settled."
            : "Refund was not completed by the provider."
      )
      setSelectedPayment(null)
      setCancellationReason("")
    } catch {
      toast.error(
        "Unable to process refund. Please check the payment and try again."
      )
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CreditCard className="size-4 text-muted-foreground" />
            <CardTitle className="text-base">Payment transactions</CardTitle>
          </div>
          <CardDescription>
            Refunds are processed through the original payment provider. The
            order is automatically cancelled after every paid transaction is
            fully refunded and settled.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length ? (
            <div className="divide-y">
              {payments.map((payment) => {
                const remaining =
                  Number(payment.amount) -
                  (refundableAmounts.get(payment.id) ?? 0)
                const canRefund =
                  canUpdate &&
                  payment.type === "PAYMENT" &&
                  payment.status === "PAID" &&
                  payment.provider === "STRIPE" &&
                  Boolean(payment.transactionId) &&
                  remaining > 0

                return (
                  <div
                    key={payment.id}
                    className="space-y-3 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium">
                          {payment.method} · {payment.provider}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {payment.type} transaction
                        </p>
                      </div>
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

                    <div className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                      <p>
                        <span className="text-muted-foreground">Amount: </span>
                        {formatAmount(payment.currency, Number(payment.amount))}
                      </p>
                      <p>
                        <span className="text-muted-foreground">Date: </span>
                        {new Date(payment.createdAt).toLocaleString()}
                      </p>
                      <p className="break-all sm:col-span-2">
                        <span className="text-muted-foreground">
                          Transaction ID:{" "}
                        </span>
                        {payment.transactionId || "Not available"}
                      </p>
                    </div>

                    {payment.notes && (
                      <p className="text-xs text-muted-foreground">
                        {payment.notes}
                      </p>
                    )}

                    {canRefund && (
                      <div className="flex justify-end border-t border-dashed pt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setCancellationReason("")
                            setSelectedPayment(payment)
                          }}
                        >
                          <RotateCcw className="size-3.5" />
                          Issue refund
                          <span className="text-muted-foreground">
                            · {formatAmount(payment.currency, remaining)}
                          </span>
                        </Button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No payment transaction recorded.
            </p>
          )}
        </CardContent>
      </Card>

      <OrderRefundDialog
        payment={selectedPayment}
        refundableAmount={
          selectedPayment
            ? Number(selectedPayment.amount) -
              (refundableAmounts.get(selectedPayment.id) ?? 0)
            : 0
        }
        cancellationReason={cancellationReason}
        isLoading={isLoading}
        onCancellationReasonChange={setCancellationReason}
        onCancel={closeDialog}
        onConfirm={confirmRefund}
        onOpenChange={(open) => {
          if (!open) closeDialog()
        }}
      />
    </>
  )
}
