"use client"

import type { ReactNode } from "react"
import { AlertCircle, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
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

function formatDate(value?: string | null) {
  return value ? new Date(value).toLocaleString() : "—"
}

export function MessageDetailsSheet({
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

  const lifecycle = data
    ? [
        { label: "Created", at: data.createdAt },
        { label: "Accepted", at: data.acceptedAt },
        { label: "Sent", at: data.sentAt },
        { label: "Delivered", at: data.deliveredAt },
        { label: "Read", at: data.readAt },
        { label: "Failed", at: data.failedAt },
      ].filter((event) => event.at)
    : []

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader className="border-b px-5 pb-4">
          <div className="flex items-center gap-2">
            <SheetTitle>Message details</SheetTitle>
            {data && (
              <Badge variant={statusVariant[data.status]}>{data.status}</Badge>
            )}
          </div>
          <SheetDescription>
            Delivery lifecycle, provider information and attempt history.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-6 px-5 pb-6">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading message details...
            </p>
          ) : isError || !data ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Message details could not be loaded.
            </p>
          ) : (
            <>
              <section className="grid gap-4 sm:grid-cols-2">
                <Detail label="Recipient">
                  {data.recipientName ||
                    data.recipientEmail ||
                    data.recipientPhone ||
                    "—"}
                </Detail>
                <Detail label="Destination">
                  {data.recipientEmail || data.recipientPhone || "—"}
                </Detail>
                <Detail label="Recipient type">{data.recipientType}</Detail>
                <Detail label="Channel">
                  <Badge variant="outline">{data.channel}</Badge>
                </Detail>
                <Detail label="Message status">
                  <Badge variant={statusVariant[data.status]}>
                    {data.status}
                  </Badge>
                </Detail>
                <Detail label="Message type">{data.type}</Detail>
                <Detail label="Priority">{data.priority}</Detail>
                <Detail label="Template">
                  {data.templateKey || "Direct message"}
                </Detail>
                <Detail label="Subject">{data.subject || "—"}</Detail>
                <Detail label="Provider">{data.provider || "—"}</Detail>
                <Detail label="Provider message ID">
                  <span className="font-mono text-xs break-all">
                    {data.providerMessageId || "—"}
                  </span>
                </Detail>
                <Detail label="Attempts">
                  {data.attemptCount} / {data.maxAttempts}
                </Detail>
                <Detail label="Scheduled">
                  {formatDate(data.scheduledAt)}
                </Detail>
                <Detail label="Next retry">
                  {formatDate(data.nextRetryAt)}
                </Detail>
                <Detail label="Triggered by">
                  {data.triggeredBy?.name || "System / automated"}
                </Detail>
                <Detail label="Related entity">
                  {data.entityType
                    ? `${data.entityType} · ${data.entityId ?? "—"}`
                    : "—"}
                </Detail>
              </section>

              {(data.preview || data.lastError) && (
                <section className="space-y-3">
                  {data.preview && (
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold">
                        Safe message preview
                      </h3>
                      <p className="rounded-md bg-muted/50 p-3 text-sm leading-6 wrap-break-word whitespace-pre-wrap">
                        {data.preview}
                      </p>
                    </div>
                  )}
                  {data.lastError && (
                    <div className="space-y-1 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm">
                      <div className="flex items-center gap-2 font-medium">
                        <AlertCircle className="size-4 shrink-0 text-destructive" />
                        {data.status === "CANCELLED"
                          ? "Why wasn't this message sent?"
                          : "Latest delivery error"}
                      </div>
                      <p className="pl-6 text-muted-foreground">
                        {data.lastError}
                      </p>
                    </div>
                  )}
                </section>
              )}

              <section className="space-y-3">
                <h3 className="text-sm font-semibold">Delivery timeline</h3>
                <ol className="relative ml-2 space-y-3 border-l pl-5">
                  {lifecycle.map((event) => (
                    <li key={event.label} className="relative">
                      <span className="absolute top-1 left-[-25px] size-2 rounded-full bg-primary" />
                      <p className="text-sm font-medium">{event.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(event.at)}
                      </p>
                    </li>
                  ))}
                  {data.attempts?.map((attempt) => (
                    <li key={attempt.id} className="relative">
                      <span className="absolute top-1 left-[-25px] size-2 rounded-full bg-muted-foreground" />
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-medium">
                          Attempt {attempt.attemptNumber}
                        </p>
                        <Badge variant={statusVariant[attempt.status]}>
                          {attempt.status}
                        </Badge>
                        {attempt.retryable && (
                          <Badge variant="outline">Retryable</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Started {formatDate(attempt.startedAt)}
                        {attempt.finishedAt &&
                          ` · Finished ${formatDate(attempt.finishedAt)}`}
                        {attempt.provider && ` · ${attempt.provider}`}
                      </p>
                      {attempt.providerMessageId && (
                        <p className="mt-1 font-mono text-xs break-all text-muted-foreground">
                          Provider ID: {attempt.providerMessageId}
                        </p>
                      )}
                      {(attempt.errorCode || attempt.errorMessage) && (
                        <p className="mt-1 text-sm text-destructive">
                          {[attempt.errorCode, attempt.errorMessage]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                      {attempt.retryAt && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          Retry scheduled: {formatDate(attempt.retryAt)}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
                {!lifecycle.length && !data.attempts?.length && (
                  <p className="text-sm text-muted-foreground">
                    No delivery events recorded yet.
                  </p>
                )}
              </section>

              <p className="text-xs text-muted-foreground">
                Authentication tokens, template variables and raw rendered HTML
                are intentionally excluded from Admin visibility.
              </p>

              {retryAvailable && (
                <div className="flex justify-end border-t pt-4">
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
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
