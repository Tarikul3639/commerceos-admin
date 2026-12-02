"use client"

import { useMemo, useState } from "react"
import { Banknote, CreditCard, RotateCcw } from "lucide-react"
import { toast } from "sonner"

import { PaymentStatusBadge } from "@/components/shared/payment-status-badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  useCreateRefundMutation,
  useUpdatePaymentStatusMutation,
} from "@/features/payments/api/payments.api"
import type { OrderPayment } from "../../types/order.types"
import { OrderRefundDialog } from "./order-refund-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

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
  const [cashPaymentToConfirm, setCashPaymentToConfirm] =
    useState<OrderPayment | null>(null)
  const [createRefund, { isLoading }] = useCreateRefundMutation()
  const [updatePaymentStatus, { isLoading: isConfirmingPayment }] =
    useUpdatePaymentStatusMutation()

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

  const confirmCashPayment = async () => {
    if (!cashPaymentToConfirm || !canUpdate) return

    try {
      await updatePaymentStatus({
        id: cashPaymentToConfirm.id,
        data: { status: "PAID" },
      }).unwrap()
      toast.success("Cash payment confirmed and order payment marked as paid.")
      setCashPaymentToConfirm(null)
    } catch (error) {
      const responseMessage = (
        error as { data?: { message?: string | string[] } }
      )?.data?.message
      const message = Array.isArray(responseMessage)
        ? responseMessage.join(" ")
        : responseMessage
      toast.error(
        message || "Unable to confirm cash payment. Please try again."
      )
    }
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
                const canConfirmCashPayment =
                  canUpdate &&
                  payment.type === "PAYMENT" &&
                  payment.status === "PENDING" &&
                  payment.provider === "MANUAL" &&
                  payment.method === "CASH"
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
                      <PaymentStatusBadge status={payment.status} />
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

                    {(canRefund || canConfirmCashPayment) && (
                      <div className="flex flex-wrap justify-end gap-2 border-t border-dashed pt-3">
                        {canConfirmCashPayment && (
                          <Button
                            size="sm"
                            onClick={() => setCashPaymentToConfirm(payment)}
                          >
                            <Banknote className="size-3.5" />
                            Confirm cash received
                          </Button>
                        )}
                        {canRefund && (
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
                        )}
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

      <AlertDialog
        open={Boolean(cashPaymentToConfirm)}
        onOpenChange={(open) => {
          if (!open && !isConfirmingPayment) setCashPaymentToConfirm(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm cash received?</AlertDialogTitle>
            <AlertDialogDescription>
              Confirm only after the customer has actually paid the cash amount
              of{" "}
              {cashPaymentToConfirm
                ? formatAmount(
                    cashPaymentToConfirm.currency,
                    Number(cashPaymentToConfirm.amount)
                  )
                : ""}
              . This will mark the payment and the order as paid and notify the
              customer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isConfirmingPayment}>
              Not yet
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={isConfirmingPayment}
              onClick={(event) => {
                event.preventDefault()
                void confirmCashPayment()
              }}
            >
              {isConfirmingPayment ? "Confirming..." : "Yes, cash received"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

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
