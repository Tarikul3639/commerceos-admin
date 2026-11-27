"use client"

import { ConfirmDialog } from "@/components/dialogs/confirm-dialog"
import { Textarea } from "@/components/ui/textarea"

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
        description={
          <div className="space-y-3">
            <p>
              The order will be cancelled and reserved variant stock will be
              restored. This action cannot be undone.
            </p>
            <div className="space-y-1.5">
              <label
                htmlFor={`cancel-reason-${props.orderId}`}
                className="text-sm font-medium"
              >
                Reason (optional)
              </label>
              <Textarea
                id={`cancel-reason-${props.orderId}`}
                value={props.reason}
                onChange={(event) => props.onReasonChange(event.target.value)}
                placeholder="Add a reason for cancelling this order..."
                rows={3}
                maxLength={500}
              />
            </div>
          </div>
        }
        confirmLabel="Cancel order"
        onConfirm={props.onConfirmCancel}
        isLoading={props.isCancelling}
      />
    </>
  )
}
