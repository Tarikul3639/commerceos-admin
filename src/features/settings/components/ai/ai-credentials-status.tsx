import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface AICredentialsStatusProps {
  configured: boolean
}

export function AICredentialsStatus({ configured }: AICredentialsStatusProps) {
  return (
    <>
      <Alert variant={configured ? "default" : "destructive"}>
        <AlertTitle>
          {configured ? "Server credentials configured" : "Server credentials missing"}
        </AlertTitle>
        <AlertDescription className="text-xs leading-relaxed">
          {configured
            ? "The saved provider has an API key configured on the backend. This confirms credential presence, not a live provider connection."
            : "The saved provider does not have its API key configured on the backend. Add the matching secret before selecting this provider."}
        </AlertDescription>
      </Alert>
      <Alert>
        <AlertTitle>API keys are managed securely</AlertTitle>
        <AlertDescription className="text-xs leading-relaxed">
          Provider API keys are never stored in the database or sent to this
          dashboard. Configure OPENAI_API_KEY, GOOGLE_GENERATIVE_AI_API_KEY or
          ANTHROPIC_API_KEY in the backend environment or secret manager.
        </AlertDescription>
      </Alert>
    </>
  )
}
