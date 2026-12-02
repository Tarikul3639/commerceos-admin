import { KeyRound, ShieldCheck } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

interface AICredentialsStatusProps {
  configured: boolean
}

export function AICredentialsStatus({ configured }: AICredentialsStatusProps) {
  return (
    <Card>
      <CardHeader className="space-y-1.5">
        <div className="flex items-center gap-2">
          {configured ? (
            <ShieldCheck className="size-4 text-emerald-600" />
          ) : (
            <KeyRound className="size-4 text-destructive" />
          )}
          <CardTitle className="text-base">Provider credentials</CardTitle>
        </div>
        <CardDescription>
          {configured
            ? "The active provider has an API key configured on the backend."
            : "The active provider API key is not configured on the backend."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`size-2 shrink-0 rounded-full ${
              configured ? "bg-emerald-500" : "bg-destructive"
            }`}
          />
          <span className="font-medium">
            {configured ? "Credentials detected" : "Credentials missing"}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          API keys are never stored in the database or sent to this dashboard.
          Manage secrets in the backend environment or secret manager:
          OPENAI_API_KEY, GOOGLE_GENERATIVE_AI_API_KEY, ANTHROPIC_API_KEY, or
          MODEL_API_KEY.
        </p>
        <p className="border-t pt-3 text-xs leading-relaxed text-muted-foreground">
          This checks whether a credential is present; it does not verify a live
          connection to the provider.
        </p>
      </CardContent>
    </Card>
  )
}
