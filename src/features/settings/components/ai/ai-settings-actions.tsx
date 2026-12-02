import { Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface AISettingsActionsProps {
  isSaving: boolean
  disabled: boolean
  onSave: () => void
}

export function AISettingsActions({
  isSaving,
  disabled,
  onSave,
}: AISettingsActionsProps) {
  return (
    <Card>
      <CardContent className="space-y-3 p-4">
        <div className="space-y-1">
          <p className="text-sm font-medium">Unsaved changes</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Save to apply the selected provider and model configuration.
          </p>
        </div>
        <Button
          className="w-full"
          onClick={onSave}
          disabled={disabled || isSaving}
        >
          <Save className="size-4" />
          {isSaving ? "Saving..." : "Save AI settings"}
        </Button>
      </CardContent>
    </Card>
  )
}
