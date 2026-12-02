import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import type { UpdateAISettingsRequest } from "../../types/ai-settings.types"
import { aiProviderOptions } from "./ai-provider-options"

interface AIModelSettingsProps {
  value: UpdateAISettingsRequest
  disabled: boolean
  onChange: (
    key: keyof Pick<
      UpdateAISettingsRequest,
      "openaiModel" | "googleModel" | "anthropicModel" | "metaModel"
    >,
    model: string
  ) => void
}

const modelFields = {
  openai: "openaiModel",
  google: "googleModel",
  anthropic: "anthropicModel",
  meta: "metaModel",
} as const

export function AIModelSettings({
  value,
  disabled,
  onChange,
}: AIModelSettingsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Provider models</CardTitle>
        <CardDescription>
          Configure the model ID for each provider. The active provider&apos;s
          model is used at runtime.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5 md:grid-cols-2">
        {aiProviderOptions.map((provider) => {
          const field = modelFields[provider.id]
          return (
            <div key={provider.id} className="space-y-2">
              <Label htmlFor={field}>{provider.name} model ID</Label>
              <Input
                id={field}
                value={value[field]}
                onChange={(event) => onChange(field, event.target.value)}
                disabled={disabled}
                maxLength={120}
              />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
