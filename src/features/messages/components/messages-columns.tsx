"use client"

import { useState } from "react"
import { createColumnHelper } from "@tanstack/react-table"
import { Info } from "lucide-react"
import type { DataTableFeatures } from "@/components/data-table"
import { DataTableColumnHeader } from "@/components/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Message, MessageStatus } from "../types/message.types"
import { MessageDetailsDialog } from "./message-details-dialog"

const helper = createColumnHelper<DataTableFeatures, Message>()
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

export const messageColumns = helper.columns([
  helper.display({
    id: "recipient",
    header: "Recipient",
    cell: ({ row }) => (
      <div className="min-w-0">
        <p className="truncate font-medium">
          {row.original.recipientName ||
            row.original.recipientEmail ||
            row.original.recipientPhone ||
            "—"}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {row.original.recipientEmail ||
            row.original.recipientPhone ||
            row.original.recipientType}
        </p>
      </div>
    ),
  }),
  helper.accessor("channel", {
    header: "Channel",
    cell: ({ getValue }) => <Badge variant="outline">{getValue()}</Badge>,
  }),
  helper.display({
    id: "message",
    header: "Message",
    cell: ({ row }) => (
      <div className="min-w-0">
        <p className="max-w-[260px] truncate font-medium">
          {row.original.subject || row.original.templateKey || "Direct message"}
        </p>
        <p className="max-w-[260px] truncate text-xs text-muted-foreground">
          {row.original.preview || "—"}
        </p>
      </div>
    ),
  }),
  helper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <Badge variant={statusVariant[getValue()]}>{getValue()}</Badge>
    ),
  }),
  helper.accessor("attemptCount", {
    header: "Attempts",
    cell: ({ getValue }) => <span className="tabular-nums">{getValue()}</span>,
  }),
  helper.accessor("createdAt", {
    header: (info) => (
      <DataTableColumnHeader column={info.column} title="Created" />
    ),
    cell: ({ getValue }) => (
      <span className="text-sm text-muted-foreground">
        {new Intl.DateTimeFormat(undefined, {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(getValue()))}
      </span>
    ),
  }),
  helper.display({
    id: "actions",
    header: () => <div className="text-center">Details</div>,
    size: 80,
    minSize: 80,
    maxSize: 80,
    cell: ({ row }) => <MessageDetailsCell message={row.original} />,
  }),
])

function MessageDetailsCell({ message }: { message: Message }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="flex justify-center">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="View message details"
          title="View message details"
          onClick={() => setOpen(true)}
        >
          <Info className="size-4" />
        </Button>
      </div>
      <MessageDetailsDialog
        message={message}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}
