"use client"

import type { ReactNode } from "react"
import { AlertCircle, RotateCcw } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { usePermission } from "@/hooks/use-permission"
import { Permission } from "@/config/permissions.config"
import {
  useGetMessageQuery,
  useRetryMessageMutation,
} from "../api/messages.api"
import type { Message, MessageStatus } from "../types/message.types"

const statusVariant: Record<
  MessageStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  PENDING: "outline",
  QUEUED: "outline",
  PROCESSING: "secondary",
  ACCEPTED: "secondary",
  SENT: "default",
  DELIVERED: "default",
  READ: "default",
  RETRYING: "secondary",
  FAILED: "destructive",
  CANCELLED: "outline",
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="text-sm font-medium wrap-break-word">{children}</div>
    </div>
  )
}

export function MessageDetailsDialog({
  message,
  open,
  onOpenChange,
}: {
  message: Message
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { data, isLoading, isError } = useGetMessageQuery(message.id, {
    skip: !open,
  })
  const [retry, retryState] = useRetryMessageMutation()
  const permission = usePermission()
  const latestAttempt = data?.attempts?.at(-1)
  const retryAvailable = Boolean(
    data &&
    permission.has(Permission.MESSAGES_RETRY) &&
    (data.status === "FAILED" || data.status === "RETRYING") &&
    data.attemptCount < data.maxAttempts &&
    latestAttempt?.retryable &&
    (!latestAttempt.retryAt || new Date(latestAttempt.retryAt) <= new Date())
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Message delivery details</DialogTitle>
          <DialogDescription>
            Channel lifecycle, provider response and attempt history.
          </DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading message details...
          </p>
        ) : isError || !data ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Message details could not be loaded.
          </p>
        ) : (
          <div className="space-y-5">
            <div className="grid gap-4 rounded-lg border p-4 sm:grid-cols-2">
              <Detail label="Recipient">
                {data.recipientName ||
                  data.recipientEmail ||
                  data.recipientPhone ||
                  "—"}
              </Detail>
              <Detail label="Destination">
                {data.recipientEmail || data.recipientPhone || "—"}
              </Detail>
              <Detail label="Channel">
                <Badge variant="outline">{data.channel}</Badge>
              </Detail>
              <Detail label="Status">
                <Badge variant={statusVariant[data.status]}>
                  {data.status}
                </Badge>
              </Detail>
              <Detail label="Template">
                {data.templateKey || "Direct message"}
              </Detail>
              <Detail label="Provider">{data.provider || "—"}</Detail>
              <Detail label="Attempts">
                {data.attemptCount} / {data.maxAttempts}
              </Detail>
              <Detail label="Created">
                {new Date(data.createdAt).toLocaleString()}
              </Detail>
              <Detail label="Accepted">
                {data.acceptedAt
                  ? new Date(data.acceptedAt).toLocaleString()
                  : "—"}
              </Detail>
              <Detail label="Delivered">
                {data.deliveredAt
                  ? new Date(data.deliveredAt).toLocaleString()
                  : "—"}
              </Detail>
              <Detail label="Related entity">
                {data.entityType
                  ? `${data.entityType} · ${data.entityId ?? "—"}`
                  : "—"}
              </Detail>
              <Detail label="Triggered by">
                {data.triggeredBy
                  ? data.triggeredBy.name
                  : "System / automated"}
              </Detail>
            </div>
            {data.lastError && (
              <div className="flex gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                <span>{data.lastError}</span>
              </div>
            )}
            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Delivery timeline</h3>
              {data.attempts?.length ? (
                data.attempts.map((attempt) => (
                  <div key={attempt.id} className="rounded-lg border p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium">
                        Attempt {attempt.attemptNumber}
                      </span>
                      <Badge variant={statusVariant[attempt.status]}>
                        {attempt.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {new Date(attempt.startedAt).toLocaleString()}{" "}
                      {attempt.provider ? `· ${attempt.provider}` : ""}
                    </p>
                    {attempt.errorMessage && (
                      <p className="mt-2 text-sm text-destructive">
                        {attempt.errorMessage}
                      </p>
                    )}
                    {attempt.retryAt && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        Retry scheduled:{" "}
                        {new Date(attempt.retryAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  No delivery attempts recorded yet.
                </p>
              )}
            </section>
            <p className="text-xs text-muted-foreground">
              Rendered message content and authentication tokens are
              intentionally not exposed in the Admin panel.
            </p>
            {retryAvailable && (
              <div className="flex justify-end">
                <Button
                  disabled={retryState.isLoading}
                  onClick={async () => {
                    await retry(data.id).unwrap()
                  }}
                >
                  <RotateCcw className="mr-2 size-4" />
                  {retryState.isLoading ? "Retrying..." : "Retry delivery"}
                </Button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
