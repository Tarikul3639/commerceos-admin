"use client"

import { useState } from "react"
import type { PaginationState } from "@tanstack/react-table"
import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Permission } from "@/config/permissions.config"
import { UnauthorizedContent } from "@/features/permissions/components/unauthorized-content"
import { usePermission } from "@/hooks/use-permission"
import {
  useGetMessagesQuery,
  useGetMessagesSummaryQuery,
} from "../api/messages.api"
import { summaryMetrics } from "../constants/list-summary.constants"
import type { MessageChannel, MessageStatus } from "../types/message.types"
import { messageColumns } from "./messages-columns"

const channelStatuses: Record<MessageChannel, MessageStatus[]> = {
  EMAIL: [
    "PENDING",
    "QUEUED",
    "PROCESSING",
    "SENT",
    "DELIVERED",
    "RETRYING",
    "FAILED",
    "CANCELLED",
  ],
  WHATSAPP: [
    "PENDING",
    "QUEUED",
    "PROCESSING",
    "ACCEPTED",
    "SENT",
    "DELIVERED",
    "READ",
    "RETRYING",
    "FAILED",
    "CANCELLED",
  ],
  SYSTEM: ["ACCEPTED", "READ"],
  SMS: [
    "PENDING",
    "QUEUED",
    "PROCESSING",
    "SENT",
    "DELIVERED",
    "RETRYING",
    "FAILED",
    "CANCELLED",
  ],
  TELEGRAM: [
    "PENDING",
    "QUEUED",
    "PROCESSING",
    "SENT",
    "DELIVERED",
    "RETRYING",
    "FAILED",
    "CANCELLED",
  ],
}

const statusLabels: Record<MessageStatus, string> = {
  PENDING: "Pending",
  QUEUED: "Queued",
  PROCESSING: "Processing",
  ACCEPTED: "Accepted",
  SENT: "Sent",
  DELIVERED: "Delivered",
  READ: "Read",
  RETRYING: "Retrying",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
}

export function MessagesContent() {
  const permission = usePermission()
  const [channel, setChannel] = useState<MessageChannel | "ALL">("ALL")
  const [status, setStatus] = useState<MessageStatus | "ALL">("ALL")
  const [search, setSearch] = useState("")
  const [recipient, setRecipient] = useState("")
  const [templateKey, setTemplateKey] = useState("")
  const [fromDate, setFromDate] = useState("")
  const [toDate, setToDate] = useState("")
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })

  const summary = useGetMessagesSummaryQuery(undefined, {
    skip: !permission.has(Permission.MESSAGES_READ),
  })
  const query = useGetMessagesQuery(
    {
      page: pagination.pageIndex + 1,
      limit: pagination.pageSize,
      search: search || undefined,
      recipient: recipient || undefined,
      templateKey: templateKey || undefined,
      channel: channel === "ALL" ? undefined : channel,
      status: status === "ALL" ? undefined : status,
      fromDate: fromDate ? new Date(fromDate).toISOString() : undefined,
      toDate: toDate
        ? new Date(new Date(toDate).setHours(23, 59, 59, 999)).toISOString()
        : undefined,
    },
    { skip: !permission.has(Permission.MESSAGES_READ) }
  )

  const resetPage = () =>
    setPagination((current) => ({ ...current, pageIndex: 0 }))
  const availableStatuses =
    channel === "ALL"
      ? (Object.keys(statusLabels) as MessageStatus[])
      : channelStatuses[channel]

  const clearFilters = () => {
    setChannel("ALL")
    setStatus("ALL")
    setRecipient("")
    setTemplateKey("")
    setFromDate("")
    setToDate("")
    setSearch("")
    resetPage()
  }

  return (
    <PageContainer
      access={permission.has(Permission.MESSAGES_READ)}
      accessFallback={<UnauthorizedContent />}
      title="Messages"
      breadcrumbs={[
        { label: "Dashboard", href: "/dashboard" },
        { label: "Messages" },
      ]}
      infoContent={
        <p className="text-sm text-muted-foreground">
          Monitor delivery across Email, WhatsApp and System channels. Accepted
          means the provider accepted the request; Delivered and Read are
          separate provider-confirmed lifecycle states.
        </p>
      }
    >
      <ListSummary
        metrics={summaryMetrics}
        data={
          summary.data
            ? {
                total: summary.data.total,
                accepted: summary.data.accepted,
                pending: summary.data.pending,
                failed: summary.data.failed,
              }
            : undefined
        }
        isLoading={summary.isLoading}
      />
      <DataTable
        title="Message delivery history"
        description="All channel activity in one place. Open a message to inspect delivery attempts and retry eligible failures."
        columns={messageColumns}
        data={query.data?.data ?? []}
        isLoading={query.isLoading}
        isFetching={query.isFetching && !query.isLoading}
        onRefresh={() => void query.refetch()}
        isError={query.isError}
        error={query.error}
        emptyText="No messages match the selected filters."
        search={{
          value: search,
          onChange: (value) => {
            setSearch(value)
            resetPage()
          },
          placeholder: "Search subject, entity or message...",
        }}
        toolbarFilters={
          <div className="flex w-full flex-wrap items-center gap-2">
            <Select
              value={channel}
              onValueChange={(value) => {
                setChannel(value as MessageChannel | "ALL")
                setStatus("ALL")
                resetPage()
              }}
            >
              <SelectTrigger
                className="w-full sm:w-[145px]"
                aria-label="Filter by channel"
              >
                <SelectValue placeholder="Channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All channels</SelectItem>
                <SelectItem value="EMAIL">Email</SelectItem>
                <SelectItem value="WHATSAPP">WhatsApp</SelectItem>
                <SelectItem value="SYSTEM">System</SelectItem>
                <SelectItem value="SMS">SMS</SelectItem>
                <SelectItem value="TELEGRAM">Telegram</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={status}
              onValueChange={(value) => {
                setStatus(value as MessageStatus | "ALL")
                resetPage()
              }}
            >
              <SelectTrigger
                className="w-full sm:w-[145px]"
                aria-label="Filter by status"
              >
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                {availableStatuses.map((item) => (
                  <SelectItem key={item} value={item}>
                    {statusLabels[item]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              aria-label="Filter by recipient"
              className="w-full sm:w-[180px]"
              placeholder="Recipient..."
              value={recipient}
              onChange={(event) => {
                setRecipient(event.target.value)
                resetPage()
              }}
            />
            <Input
              aria-label="Filter by template"
              className="w-full sm:w-[180px]"
              placeholder="Template..."
              value={templateKey}
              onChange={(event) => {
                setTemplateKey(event.target.value)
                resetPage()
              }}
            />
            <Input
              aria-label="From date"
              className="w-full sm:w-[145px]"
              type="date"
              value={fromDate}
              onChange={(event) => {
                setFromDate(event.target.value)
                resetPage()
              }}
            />
            <Input
              aria-label="To date"
              className="w-full sm:w-[145px]"
              type="date"
              min={fromDate || undefined}
              value={toDate}
              onChange={(event) => {
                setToDate(event.target.value)
                resetPage()
              }}
            />
            <button
              type="button"
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </div>
        }
        pagination={pagination}
        onPaginationChange={setPagination}
        manualPagination
        totalRows={query.data?.meta.total ?? 0}
      />
    </PageContainer>
  )
}
