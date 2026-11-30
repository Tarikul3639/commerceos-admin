import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

import type { AIProviderId } from "../../types/ai-settings.types"
import { aiProviderOptions } from "./ai-provider-options"

interface AIProviderCardProps {
  provider: (typeof aiProviderOptions)[number]
  selected: boolean
  disabled: boolean
  onSelect: (provider: AIProviderId) => void
}

export function AIProviderCard({
  provider,
  selected,
  disabled,
  onSelect,
}: AIProviderCardProps) {
  const Icon = provider.icon

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => onSelect(provider.id)}
      className={cn(
        "group relative flex min-h-40 flex-col items-start gap-4 rounded-lg border bg-card p-4 text-left transition-colors",
        "hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-60",
        selected ? "border-primary bg-primary/[0.035]" : "border-border"
      )}
    >
      <span className="flex w-full items-center justify-between gap-3">
        <span
          className={cn(
            "flex size-10 items-center justify-center rounded-md",
            provider.iconClassName
          )}
        >
          <Icon className="size-5" />
        </span>
        <span
          className={cn(
            "flex size-5 items-center justify-center rounded-full border transition-colors",
            selected
              ? "border-primary bg-primary text-primary-foreground"
              : "border-muted-foreground/40 text-transparent"
          )}
          aria-hidden="true"
        >
          <Check className="size-3" />
        </span>
      </span>

      <span className="space-y-1">
        <span className="block text-sm font-semibold">{provider.name}</span>
        <span className="block text-xs leading-relaxed text-muted-foreground">
          {provider.description}
        </span>
      </span>

      <span className="mt-auto text-[11px] font-medium text-muted-foreground">
        {provider.modelFamily}
      </span>
    </button>
  )
}
