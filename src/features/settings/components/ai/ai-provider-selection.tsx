import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

import type { AIProviderId } from "../../types/ai-settings.types"
import { aiProviderOptions } from "./ai-provider-options"
import { AIProviderCard } from "./ai-provider-card"

interface AIProviderSelectionProps {
  value: AIProviderId
  disabled: boolean
  onChange: (provider: AIProviderId) => void
}

export function AIProviderSelection({
  value,
  disabled,
  onChange,
}: AIProviderSelectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Default AI provider</CardTitle>
        <CardDescription>
          Choose which provider handles AI requests across CommerceOS. Your
          selection is saved as the system default.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {aiProviderOptions.map((provider) => (
            <AIProviderCard
              key={provider.id}
              provider={provider}
              selected={value === provider.id}
              disabled={disabled}
              onSelect={onChange}
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Only the selected provider is used for new AI requests. You can
          switch providers at any time.
        </p>
      </CardContent>
    </Card>
  )
}
