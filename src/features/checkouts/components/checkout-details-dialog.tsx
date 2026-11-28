"use client"

import { useState } from "react"
import { format } from "date-fns"
import { Loader2, Mail, MapPin } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"

import {
  useGetAbandonedCheckoutQuery,
  useSendCheckoutRecoveryEmailMutation,
} from "../api/checkouts.api"
import type { AbandonedCheckout } from "../types/checkout.types"

function money(amount: string, currency: string) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount))
}

/** Shows immutable checkout, customer, shipping and refund snapshots for support staff. */
export function CheckoutDetailsDialog({
  checkout,
}: {
  checkout: AbandonedCheckout
}) {
  const [open, setOpen] = useState(false)
  const permission = usePermission()
  const { data, isLoading } = useGetAbandonedCheckoutQuery(checkout.id, {
    skip: !open,
  })
  const [sendRecovery, { isLoading: isSending }] =
    useSendCheckoutRecoveryEmailMutation()

  const handleRecovery = async () => {
    try {
      await sendRecovery(checkout.id).unwrap()
      toast.success("Recovery email sent")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not send recovery email"
      )
    }
  }

  const detail = data
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Abandoned checkout</DialogTitle>
          <DialogDescription className="break-all">
            {checkout.id}
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="size-5 animate-spin" />
          </div>
        ) : !detail ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Could not load this checkout. Close the dialog and try again.
          </p>
        ) : (
          <div className="space-y-5">
            <section className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Customer</p>
                <p className="font-medium">{detail.customer.name}</p>
                <p className="text-sm text-muted-foreground">
                  {detail.customer.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Status / Payment
                </p>
                <p className="font-medium">
                  {detail.status.replaceAll("_", " ")}
                </p>
                <p className="text-sm text-muted-foreground">
                  {detail.paymentMethod} · {detail.paymentProvider}
                </p>
              </div>
            </section>
            <Separator />
            <section className="space-y-2">
              <p className="font-medium">Items</p>
              {detail.reservation.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-3 text-sm"
                >
                  <div>
                    <p>
                      {item.productName}{" "}
                      {item.variantSku ? `· ${item.variantSku}` : ""}
                    </p>
                    <p className="text-muted-foreground">Qty {item.quantity}</p>
                  </div>
                  <p className="tabular-nums">
                    {money(item.unitPrice, detail.currency)}
                  </p>
                </div>
              ))}
            </section>
            <Separator />
            <section className="space-y-1 text-sm">
              <p className="flex items-center gap-2 font-medium">
                <MapPin className="size-4" /> Shipping snapshot
              </p>
              <p>
                {detail.shippingRecipientName} · {detail.shippingPhone}
              </p>
              <p>
                {detail.shippingAddressLine}, {detail.shippingArea},{" "}
                {detail.shippingDistrictCity} {detail.shippingPostalCode ?? ""},{" "}
                {detail.shippingCountry}
              </p>
            </section>
            <Separator />
            <section className="space-y-1 text-sm">
              {[
                ["Subtotal", detail.subtotal],
                ["Coupon discount", `-${detail.discount}`],
                ["Shipping", detail.shippingFee],
                ["Tax", detail.tax],
                ["Total", detail.total],
              ].map(([label, amount]) => (
                <div key={label} className="flex justify-between">
                  <span>{label}</span>
                  <span className="tabular-nums">
                    {label === "Coupon discount"
                      ? `-${money(detail.discount, detail.currency)}`
                      : money(String(amount).replace("-", ""), detail.currency)}
                  </span>
                </div>
              ))}
              {detail.refundId && (
                <p className="pt-2 text-amber-600">
                  Refund: {detail.refundId}{" "}
                  {detail.refundedAt
                    ? `· ${format(new Date(detail.refundedAt), "PPp")}`
                    : ""}
                </p>
              )}
            </section>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">
                Created {format(new Date(detail.createdAt), "PPp")}
              </p>
              {permission.has(Permission.ORDER_UPDATE) && (
                <Button
                  onClick={handleRecovery}
                  disabled={isSending || Boolean(detail.recoveryEmailSentAt)}
                >
                  {isSending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Mail className="size-4" />
                  )}
                  {detail.recoveryEmailSentAt
                    ? "Recovery email sent"
                    : "Send recovery email"}
                </Button>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
