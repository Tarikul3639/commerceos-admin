import { useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/dialogs/confirm-dialog"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { OrderReturn } from "../types/return.types"
import {
  useApproveOrderReturnMutation,
  useCompleteOrderReturnMutation,
  useRejectOrderReturnMutation,
} from "../api/returns.api"

export function ReturnActions({
  data,
  canUpdate,
}: {
  data: OrderReturn
  canUpdate: boolean
}) {
  const [rejectionReason, setRejectionReason] = useState("")
  const [confirmCompleteOpen, setConfirmCompleteOpen] = useState(false)
  const [approveReturn, { isLoading: isApproving }] =
    useApproveOrderReturnMutation()
  const [rejectReturn, { isLoading: isRejecting }] =
    useRejectOrderReturnMutation()
  const [completeReturn, { isLoading: isCompleting }] =
    useCompleteOrderReturnMutation()
  const isBusy = isApproving || isRejecting || isCompleting

  const handleApprove = async () => {
    if (!canUpdate) return
    try {
      await approveReturn(data.id).unwrap()
      toast.success("Return approved")
    } catch {
      toast.error("Could not approve return")
    }
  }

  const handleReject = async () => {
    if (!canUpdate) return
    const reason = rejectionReason.trim()
    if (reason.length < 3) {
      toast.error("Please enter a rejection reason (at least 3 characters)")
      return
    }
    try {
      await rejectReturn({ id: data.id, reason }).unwrap()
      setRejectionReason("")
      toast.success("Return rejected")
    } catch {
      toast.error("Could not reject return")
    }
  }

  const handleComplete = async () => {
    if (!canUpdate) return
    try {
      await completeReturn(data.id).unwrap()
      setConfirmCompleteOpen(false)
      toast.success("Return completed and tracked stock restored")
    } catch {
      toast.error("Could not complete return")
    }
  }

  return (
    <>
      {canUpdate && data.status === "PENDING" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Review request</CardTitle>
            <CardDescription>
              Approve the request or provide a reason when rejecting it.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="return-rejection-reason">Rejection reason</Label>
              <Textarea
                id="return-rejection-reason"
                value={rejectionReason}
                onChange={(event) => setRejectionReason(event.target.value)}
                placeholder="Explain why this return is being rejected..."
                maxLength={500}
                rows={3}
              />
            </div>
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={isBusy || rejectionReason.trim().length < 3}
              >
                {isRejecting ? "Rejecting..." : "Reject return"}
              </Button>
              <Button onClick={handleApprove} disabled={isBusy}>
                {isApproving ? "Approving..." : "Approve return"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {canUpdate && data.status === "APPROVED" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Complete return</CardTitle>
            <CardDescription>
              Complete only after goods have physically arrived and passed
              inspection. Tracked variant stock will be restored. No refund will
              be issued.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-end">
            <Button
              onClick={() => setConfirmCompleteOpen(true)}
              disabled={isBusy}
            >
              Complete return & restore stock
            </Button>
          </CardContent>
        </Card>
      )}

      <ConfirmDialog
        open={confirmCompleteOpen}
        onOpenChange={setConfirmCompleteOpen}
        title="Complete this return?"
        description="Confirm only after the returned goods have been received and inspected. Tracked variant stock will be restored. No refund will be issued."
        confirmLabel={isCompleting ? "Completing..." : "Complete return"}
        onConfirm={handleComplete}
        isLoading={isCompleting}
      />
    </>
  )
}
