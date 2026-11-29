"use client"

import { useState } from "react"
import type { PaginationState } from "@tanstack/react-table"
import { DataTable } from "@/components/data-table"
import { PageContainer } from "@/components/layout/page-container"
import { ListSummary } from "@/components/shared/list-summary"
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

export function MessagesContent() {
  const permission = usePermission()
  const [channel, setChannel] = useState<MessageChannel | "ALL">("ALL")
  const [status, setStatus] = useState<MessageStatus | "ALL">("ALL")
  const [search, setSearch] = useState("")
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
      channel: channel === "ALL" ? undefined : channel,
      status: status === "ALL" ? undefined : status,
    },
    { skip: !permission.has(Permission.MESSAGES_READ) }
  )

  const resetPage = () =>
    setPagination((current) => ({ ...current, pageIndex: 0 }))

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
                delivered: summary.data.delivered,
                pending: summary.data.pending,
                failed: summary.data.failed,
              }
            : undefined
        }
        isLoading={summary.isLoading}
      />
      <DataTable
        title="Message delivery history"
        description="All channels in one delivery log. Select a row's details to inspect attempts and retry eligible failures."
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
          placeholder: "Search recipient, subject or template...",
        }}
        toolbarFilters={
          <>
            <Select
              value={channel}
              onValueChange={(value) => {
                setChannel(value as MessageChannel | "ALL")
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
                <SelectItem value="PENDING">Pending</SelectItem>
                <SelectItem value="QUEUED">Queued</SelectItem>
                <SelectItem value="PROCESSING">Processing</SelectItem>
                <SelectItem value="ACCEPTED">Accepted</SelectItem>
                <SelectItem value="SENT">Sent</SelectItem>
                <SelectItem value="DELIVERED">Delivered</SelectItem>
                <SelectItem value="READ">Read</SelectItem>
                <SelectItem value="RETRYING">Retrying</SelectItem>
                <SelectItem value="FAILED">Failed</SelectItem>
                <SelectItem value="CANCELLED">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </>
        }
        pagination={pagination}
        onPaginationChange={setPagination}
        manualPagination
        totalRows={query.data?.meta.total ?? 0}
      />
    </PageContainer>
  )
}
