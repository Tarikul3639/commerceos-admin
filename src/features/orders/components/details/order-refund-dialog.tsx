"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import type { OrderPayment } from "../../types/order.types"

const cancellationReasons = [
  "Customer requested cancellation",
  "Order placed by mistake",
  "Customer changed their mind",
  "Unable to fulfill the order",
]

function formatAmount(currency: string, amount: number) {
  return `${currency} ${amount.toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

interface OrderRefundDialogProps {
  payment: OrderPayment | null
  refundableAmount: number
  cancellationReason: string
  isLoading: boolean
  onCancellationReasonChange: (reason: string) => void
  onCancel: () => void
  onConfirm: () => void
  onOpenChange: (open: boolean) => void
}

export function OrderRefundDialog({
  payment,
  refundableAmount,
  cancellationReason,
  isLoading,
  onCancellationReasonChange,
  onCancel,
  onConfirm,
  onOpenChange,
}: OrderRefundDialogProps) {
  return (
    <Dialog open={Boolean(payment)} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Refund and cancel order?</DialogTitle>
          <DialogDescription>
            {payment ? (
              <>
                A refund of{" "}
                <span className="font-semibold text-primary">
                  {formatAmount(payment.currency, refundableAmount)}
                </span>{" "}
                will be requested from Stripe. The order will be cancelled
                automatically after every paid transaction is fully refunded and
                settled.
              </>
            ) : (
              "Review the refund and cancellation details."
            )}
          </DialogDescription>
        </DialogHeader>

        <Alert variant="destructive">
          <AlertTitle>Order cancellation</AlertTitle>
          <AlertDescription>
            Inventory will be restored and the customer will see the reason
            below after the order is cancelled. A pending or failed refund will
            not cancel the order.
          </AlertDescription>
        </Alert>

        <div>
          <div className="space-y-2">
            <Label
              htmlFor="refund-cancellation-reason"
              className="text-sm font-medium"
            >
              Cancellation reason <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="refund-cancellation-reason"
              value={cancellationReason}
              onChange={(event) =>
                onCancellationReasonChange(event.target.value)
              }
              placeholder="Explain why this order is being cancelled..."
              maxLength={500}
              rows={3}
              disabled={isLoading}
            />
            <p className="text-right text-xs text-muted-foreground">
              {cancellationReason.length}/500
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {cancellationReasons.map((reason) => (
              <Button
                key={reason}
                type="button"
                size="xs"
                variant={
                  cancellationReason === reason ? "secondary" : "outline"
                }
                disabled={isLoading}
                onClick={() => onCancellationReasonChange(reason)}
              >
                {reason}
              </Button>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={!cancellationReason.trim() || isLoading}
          >
            {isLoading ? "Processing..." : "Process refund"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
