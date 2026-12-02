"use client"

import { useState } from "react"
import {
  CheckCircle2,
  MoreHorizontal,
  PackageCheck,
  Truck,
  XCircle,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Permission } from "@/config/permissions.config"
import { usePermission } from "@/hooks/use-permission"

import {
  useCancelOrderMutation,
  useUpdateOrderStatusMutation,
} from "../../api/orders.api"
import type { OrderStatus } from "../../types/order.types"
import { OrderActionDialogs } from "./order-action-dialogs"

const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending", icon: CheckCircle2 },
  { value: "CONFIRMED", label: "Confirmed", icon: CheckCircle2 },
  { value: "PROCESSING", label: "Processing", icon: PackageCheck },
  { value: "SHIPPED", label: "Shipped", icon: Truck },
  { value: "DELIVERED", label: "Delivered", icon: CheckCircle2 },
] as const

type UpdatableOrderStatus = (typeof STATUS_OPTIONS)[number]["value"]

const NEXT_STATUS: Partial<Record<OrderStatus, UpdatableOrderStatus>> = {
  PENDING: "CONFIRMED",
  CONFIRMED: "PROCESSING",
  PROCESSING: "SHIPPED",
  SHIPPED: "DELIVERED",
}

const getStatusLabel = (status: OrderStatus) =>
  STATUS_OPTIONS.find((option) => option.value === status)?.label ??
  status.toLowerCase()

interface Props {
  orderId: string
  orderNumber: string
  currentStatus: OrderStatus
  paymentStatus: string
  isCashOnDelivery?: boolean
  compact?: boolean
}

export function OrderStatusActions({
  orderId,
  orderNumber,
  currentStatus,
  paymentStatus,
  isCashOnDelivery = false,
  compact = false,
}: Props) {
  const [statusOpen, setStatusOpen] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [pendingStatus, setPendingStatus] =
    useState<UpdatableOrderStatus | null>(null)
  const [reason, setReason] = useState("")

  const canUpdate = usePermission().has(Permission.ORDER_UPDATE)
  const [updateOrderStatus, { isLoading: isUpdating }] =
    useUpdateOrderStatusMutation()
  const [cancelOrder, { isLoading: isCancelling }] = useCancelOrderMutation()

  const canFulfill = paymentStatus === "PAID" || isCashOnDelivery
  const nextStatus = NEXT_STATUS[currentStatus]
  const manualStatusOptions = STATUS_OPTIONS.filter(
    ({ value }) =>
      value !== currentStatus &&
      value !== nextStatus &&
      (canFulfill || value === "PENDING")
  )
  const canCancel =
    paymentStatus !== "PAID" &&
    currentStatus !== "SHIPPED" &&
    currentStatus !== "DELIVERED"

  const selectStatus = (status: UpdatableOrderStatus) => {
    setPendingStatus(status)
    setStatusOpen(true)
  }

  const confirmStatusChange = async () => {
    if (!canUpdate || !pendingStatus) return

    try {
      await updateOrderStatus({
        id: orderId,
        data: { status: pendingStatus },
      }).unwrap()

      toast.success(`Order status changed to ${pendingStatus.toLowerCase()}.`)
      setStatusOpen(false)
      setPendingStatus(null)
    } catch {
      toast.error("Unable to update order status. Please try again.")
    }
  }

  const confirmCancellation = async () => {
    const cancellationReason = reason.trim()
    if (!canUpdate || !cancellationReason) return

    try {
      await cancelOrder({
        id: orderId,
        reason: cancellationReason,
      }).unwrap()

      toast.success("Order cancelled and reserved stock restored.")
      setReason("")
      setCancelOpen(false)
    } catch (error) {
      const responseMessage = (
        error as { data?: { message?: string | string[] } }
      )?.data?.message
      const message = Array.isArray(responseMessage)
        ? responseMessage.join(" ")
        : responseMessage

      toast.error(message || "Unable to cancel order. Please try again.")
    }
  }

  const handleStatusDialogChange = (open: boolean) => {
    setStatusOpen(open)
    if (!open) setPendingStatus(null)
  }

  const handleCancelDialogChange = (open: boolean) => {
    setCancelOpen(open)
    if (!open) setReason("")
  }

  if (!canUpdate || currentStatus === "CANCELLED") return null

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant={compact ? "ghost" : "outline"}
            size={compact ? "icon-sm" : "sm"}
            aria-label="Order actions"
            disabled={isUpdating || isCancelling}
          >
            {compact ? <MoreHorizontal className="size-4" /> : "Update status"}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-auto min-w-52">
          <DropdownMenuLabel>Current stage</DropdownMenuLabel>
          <DropdownMenuItem
            disabled
            className="font-medium text-foreground opacity-100"
          >
            {getStatusLabel(currentStatus)}
          </DropdownMenuItem>

          {nextStatus && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Next step</DropdownMenuLabel>
              {canFulfill ? (
                STATUS_OPTIONS.filter(({ value }) => value === nextStatus).map(
                  ({ value, label, icon: Icon }) => (
                    <DropdownMenuItem
                      key={value}
                      onSelect={() => selectStatus(value)}
                    >
                      <Icon className="size-4 text-primary" />
                      Move to {label}
                    </DropdownMenuItem>
                  )
                )
              ) : (
                <DropdownMenuItem disabled>
                  Confirm payment before fulfillment
                </DropdownMenuItem>
              )}
            </>
          )}

          {manualStatusOptions.length > 0 && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  Change stage manually
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="w-auto min-w-44">
                  <DropdownMenuLabel>Choose a stage</DropdownMenuLabel>
                  {manualStatusOptions.map(({ value, label, icon: Icon }) => (
                    <DropdownMenuItem
                      key={value}
                      onSelect={() => selectStatus(value)}
                    >
                      <Icon className="size-4" />
                      {label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </>
          )}

          {canCancel && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setCancelOpen(true)}
              >
                <XCircle className="size-4" />
                Cancel order
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <OrderActionDialogs
        orderId={orderId}
        orderNumber={orderNumber}
        currentStatus={currentStatus}
        pendingStatus={pendingStatus}
        reason={reason}
        onReasonChange={setReason}
        statusOpen={statusOpen}
        cancelOpen={cancelOpen}
        onStatusOpenChange={handleStatusDialogChange}
        onCancelOpenChange={handleCancelDialogChange}
        onConfirmStatus={confirmStatusChange}
        onConfirmCancel={confirmCancellation}
        isUpdating={isUpdating}
        isCancelling={isCancelling}
      />
    </>
  )
}
