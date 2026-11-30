import { Save } from "lucide-react"

import { Button } from "@/components/ui/button"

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
    <div className="flex justify-end">
      <Button onClick={onSave} disabled={disabled || isSaving}>
        <Save className="size-4" />
        {isSaving ? "Saving..." : "Save AI settings"}
      </Button>
    </div>
  )
}
