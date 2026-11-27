"use client"

import { Clock3 } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useGetActivityLogsQuery } from "@/features/activity-logs/api/activity-logs.api"

export function OrderActivity({ orderId }: { orderId: string }) {
  const { data, isLoading } = useGetActivityLogsQuery({
    module: "ORDER",
    entityType: "Order",
    entityId: orderId,
    page: 1,
    limit: 50,
  })
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Clock3 className="size-4 text-muted-foreground" />
          <CardTitle className="text-base">Order activity</CardTitle>
        </div>
        <CardDescription>
          Status corrections and other recorded changes, newest first.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading order activity...
          </p>
        ) : data?.data.length ? (
          <div className="relative space-y-0 border-l pl-4">
            {data.data
              .slice()
              .reverse()
              .map((activity) => (
                <div key={activity.id} className="relative pb-4 last:pb-0">
                  <span className="absolute top-1 -left-5.5 size-2.5 rounded-full border-2 border-background bg-primary" />
                  <p className="text-sm font-medium">
                    {activity.description ||
                      activity.action.replaceAll("_", " ").toLowerCase()}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {activity.user?.name || "System"} ·{" "}
                    {new Date(activity.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No activity has been recorded for this order yet.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
