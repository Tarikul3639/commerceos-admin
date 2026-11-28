"use client"

import { ConfirmDialog } from "@/components/dialogs/confirm-dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const CANCELLATION_REASON_SUGGESTIONS = [
  "Customer requested cancellation",
  "Product is out of stock",
  "Payment was not received",
  "Unable to verify order details",
  "Invalid or incomplete shipping address",
  "Delivery is unavailable in the customer’s area",
  "Duplicate order",
  "Product information or pricing error",
] as const

interface OrderActionDialogsProps {
  orderId: string
  orderNumber: string
  currentStatus: string
  pendingStatus: string | null
  reason: string
  onReasonChange: (value: string) => void
  statusOpen: boolean
  cancelOpen: boolean
  onStatusOpenChange: (open: boolean) => void
  onCancelOpenChange: (open: boolean) => void
  onConfirmStatus: () => void
  onConfirmCancel: () => void
  isUpdating: boolean
  isCancelling: boolean
}

export function OrderActionDialogs(props: OrderActionDialogsProps) {
  return (
    <>
      <ConfirmDialog
        open={props.statusOpen}
        onOpenChange={props.onStatusOpenChange}
        title={`Change order stage to ${props.pendingStatus?.toLowerCase() ?? "selected"}?`}
        description={`Order ${props.orderNumber} will move from ${props.currentStatus.toLowerCase()} to ${props.pendingStatus?.toLowerCase() ?? "the selected stage"}. This change will be recorded in order activity.`}
        confirmLabel="Update order"
        onConfirm={props.onConfirmStatus}
        isLoading={props.isUpdating}
      />
      <ConfirmDialog
        open={props.cancelOpen}
        onOpenChange={props.onCancelOpenChange}
        title="Cancel this order?"
        descriptionAsChild
        description={
          <div className="w-full max-w-full min-w-0 space-y-3">
            <p>
              The order will be cancelled and reserved stock will be restored.
              This action cannot be undone. The reason will be saved and shown
              to the customer.
            </p>
            <div className="w-full max-w-full min-w-0 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`cancel-reason-${props.orderId}`}
                  className="text-sm font-medium"
                >
                  Cancellation reason{" "}
                  <span className="text-destructive">*</span>
                </label>
                <span className="text-xs text-muted-foreground">
                  {props.reason.trim().length}/500
                </span>
              </div>
              <div
                className="block w-full max-w-full min-w-0 overflow-x-scroll overscroll-x-contain pb-2"
                aria-label="Suggested cancellation reasons"
              >
                <div className="flex w-max flex-nowrap gap-1.5">
                  {CANCELLATION_REASON_SUGGESTIONS.map((suggestion) => (
                    <Button
                      key={suggestion}
                      type="button"
                      size="sm"
                      variant={
                        props.reason === suggestion ? "secondary" : "outline"
                      }
                      className="h-7 shrink-0 px-2 text-[11px] font-normal whitespace-nowrap"
                      onClick={() => props.onReasonChange(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              </div>
              <Textarea
                id={`cancel-reason-${props.orderId}`}
                value={props.reason}
                onChange={(event) => props.onReasonChange(event.target.value)}
                placeholder="Choose a suggestion or write a specific reason..."
                rows={3}
                maxLength={500}
                required
                aria-required="true"
              />
              {!props.reason.trim() && (
                <p className="text-xs text-muted-foreground">
                  Select a suggestion or enter a reason to continue.
                </p>
              )}
            </div>
          </div>
        }
        confirmLabel="Cancel order"
        onConfirm={props.onConfirmCancel}
        isLoading={props.isCancelling}
        confirmDisabled={!props.reason.trim()}
      />
    </>
  )
}
