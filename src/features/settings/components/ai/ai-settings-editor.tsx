"use client"

import { useState } from "react"
import { toast } from "sonner"

import { getErrorMessage } from "@/lib/utils/error"

import {
  useUpdateAISettingsMutation,
} from "../../api/ai-settings.api"
import type {
  AIProviderId,
  AISettings,
  UpdateAISettingsRequest,
} from "../../types/ai-settings.types"
import { AICredentialsStatus } from "./ai-credentials-status"
import { AIModelSettings } from "./ai-model-settings"
import { AIProviderSelection } from "./ai-provider-selection"
import { AISettingsActions } from "./ai-settings-actions"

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
    try {
      await saveSettings(form).unwrap()
      toast.success("AI settings saved")
    } catch (error) {
      toast.error(getErrorMessage(error) || "Unable to save AI settings")
    }
  }

  return (
    <div className="space-y-5">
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
      <AICredentialsStatus configured={settings.activeProviderConfigured} />
      {canUpdate && isDirty && (
        <AISettingsActions
          isSaving={isSaving}
          disabled={
            isFetching ||
            !form.openaiModel.trim() ||
            !form.googleModel.trim() ||
            !form.anthropicModel.trim() ||
            !form.metaModel.trim()
          }
          onSave={() => void onSave()}
        />
      )}
    </div>
  )
}
