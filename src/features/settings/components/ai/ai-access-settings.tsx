"use client"

import { LoaderCircle, ShieldCheck, Users } from "lucide-react"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { getErrorMessage } from "@/lib/utils/error"

import {
  useGetAIAccessPoliciesQuery,
  useUpdateAIAccessPolicyMutation,
} from "../../api/ai-access.api"
import type { AIAccessPolicy, AIAccessRole } from "../../types/ai-access.types"

const staffRoles: { role: AIAccessRole; label: string; description: string }[] =
  [
    {
      role: "SUPER_ADMIN",
      label: "Super Admin",
      description: "Full platform administration",
    },
    {
      role: "ADMIN",
      label: "Admin",
      description: "Administrative dashboard access",
    },
    {
      role: "MANAGER",
      label: "Manager",
      description: "Operational management access",
    },
    {
      role: "EMPLOYEE",
      label: "Employee",
      description: "Staff with limited permissions",
    },
  ]

interface AIAccessSettingsProps {
  canRead: boolean
  canUpdate: boolean
}

export function AIAccessSettings({
  canRead,
  canUpdate,
}: AIAccessSettingsProps) {
  const { data, isLoading, error, refetch } = useGetAIAccessPoliciesQuery(
    undefined,
    {
      skip: !canRead,
    }
  )
  const [updatePolicy, { isLoading: isSaving }] =
    useUpdateAIAccessPolicyMutation()

  async function onToggle(policy: AIAccessPolicy, enabled: boolean) {
    try {
      await updatePolicy({
        actorType: policy.actorType,
        ...(policy.role ? { role: policy.role } : {}),
        enabled,
      }).unwrap()
      toast.success("AI access policy updated")
    } catch (updateError) {
      toast.error(getErrorMessage(updateError) || "Unable to update AI access")
    }
  }

  function renderPolicy(
    policy: AIAccessPolicy,
    title: string,
    description: string
  ) {
    return (
      <div
        key={policy.id}
        className="flex items-center justify-between gap-4 py-3"
      >
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <Switch
          checked={policy.enabled}
          onCheckedChange={(enabled) => void onToggle(policy, enabled)}
          disabled={!canUpdate || isSaving}
          aria-label={`Allow AI for ${title}`}
        />
      </div>
    )
  }

  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold tracking-tight">
          AI access control
        </h2>
        <p className="text-sm text-muted-foreground">
          Choose which account types can send requests to the AI assistant.
          Changes are enforced by the backend.
        </p>
      </div>

      {error ? (
        <Alert variant="destructive">
          <AlertTitle>Could not load AI access policies</AlertTitle>
          <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
            <span>AI access configuration is temporarily unavailable.</span>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      ) : isLoading || !data ? (
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-4 w-72 max-w-full" />
          </CardHeader>
          <CardContent className="space-y-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-12 w-full" />
            ))}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-muted-foreground" />
                <CardTitle className="text-base">Staff access</CardTitle>
              </div>
              <CardDescription>
                Control AI availability separately for each dashboard role.
              </CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              {staffRoles.map(({ role, label, description }) => {
                const policy = data.find(
                  (item) => item.actorType === "STAFF" && item.role === role
                )
                return policy ? renderPolicy(policy, label, description) : null
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="size-4 text-muted-foreground" />
                <CardTitle className="text-base">Storefront access</CardTitle>
              </div>
              <CardDescription>
                Control AI availability for signed-in shoppers and visitors.
              </CardDescription>
            </CardHeader>
            <CardContent className="divide-y">
              {data
                .filter((item) => item.actorType === "CUSTOMER")
                .map((policy) =>
                  renderPolicy(
                    policy,
                    "Customers",
                    "Authenticated customer accounts"
                  )
                )}
              {data
                .filter((item) => item.actorType === "GUEST")
                .map((policy) =>
                  renderPolicy(
                    policy,
                    "Guests",
                    "Visitors who are not signed in"
                  )
                )}
            </CardContent>
          </Card>
        </div>
      )}

      {!canUpdate && !isLoading && (
        <p className="text-xs text-muted-foreground">
          You have read-only access to these policies.
        </p>
      )}
      {isSaving && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <LoaderCircle className="size-3 animate-spin" />
          Saving access policy…
        </p>
      )}
    </section>
  )
}
