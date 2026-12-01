"use client"

import { useState } from "react"
import { toast } from "sonner"

import { UnsavedChangesBar } from "@/components/shared/unsaved-changes-bar"
import { getErrorMessage } from "@/lib/utils/error"

import { useUpdateAISettingsMutation } from "../../api/ai-settings.api"
import type {
  AIProviderId,
  AISettings,
  UpdateAISettingsRequest,
} from "../../types/ai-settings.types"
import { AICredentialsStatus } from "./ai-credentials-status"
import { AIModelSettings } from "./ai-model-settings"
import { AIProviderSelection } from "./ai-provider-selection"

interface AISettingsEditorProps {
  settings: AISettings
  canUpdate: boolean
  isFetching: boolean
}

export function AISettingsEditor({
  settings,
  canUpdate,
  isFetching,
}: AISettingsEditorProps) {
  const [saveSettings, { isLoading: isSaving }] = useUpdateAISettingsMutation()
  const [form, setForm] = useState<UpdateAISettingsRequest>(() => ({
    activeProvider: settings.activeProvider,
    openaiModel: settings.openaiModel,
    googleModel: settings.googleModel,
    anthropicModel: settings.anthropicModel,
    metaModel: settings.metaModel,
  }))

  const isDirty =
    form.activeProvider !== settings.activeProvider ||
    form.openaiModel !== settings.openaiModel ||
    form.googleModel !== settings.googleModel ||
    form.anthropicModel !== settings.anthropicModel ||
    form.metaModel !== settings.metaModel

  function resetForm() {
    setForm({
      activeProvider: settings.activeProvider,
      openaiModel: settings.openaiModel,
      googleModel: settings.googleModel,
      anthropicModel: settings.anthropicModel,
      metaModel: settings.metaModel,
    })
  }

  function updateProvider(activeProvider: AIProviderId) {
    setForm((current) => ({ ...current, activeProvider }))
  }

  function updateModel(
    key: keyof Pick<
      UpdateAISettingsRequest,
      "openaiModel" | "googleModel" | "anthropicModel" | "metaModel"
    >,
    model: string
  ) {
    setForm((current) => ({ ...current, [key]: model }))
  }

  async function onSave() {
    if (
      !form.openaiModel.trim() ||
      !form.googleModel.trim() ||
      !form.anthropicModel.trim() ||
      !form.metaModel.trim()
    ) {
      toast.error("All provider model IDs are required")
      return
    }

    try {
      await saveSettings(form).unwrap()
      toast.success("AI settings saved")
    } catch (error) {
      toast.error(getErrorMessage(error) || "Unable to save AI settings")
    }
  }

  return (
    <>
      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <AIProviderSelection
            value={form.activeProvider}
            disabled={!canUpdate || isSaving}
            onChange={updateProvider}
          />
          <AIModelSettings
            value={form}
            disabled={!canUpdate || isSaving}
            onChange={updateModel}
          />
        </div>

        <aside className="min-w-0 space-y-4">
          <AICredentialsStatus configured={settings.activeProviderConfigured} />
        </aside>
      </div>

      {canUpdate && (
        <UnsavedChangesBar
          open={isDirty}
          isSaving={isSaving || isFetching}
          message="You have unsaved AI settings."
          saveLabel="Save changes"
          discardLabel="Discard"
          onSave={() => void onSave()}
          onDiscard={resetForm}
        />
      )}
    </>
  )
}
