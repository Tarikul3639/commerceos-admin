import type { ComponentType, SVGProps } from "react"

import SvgClaude from "@/components/icons/claude"
import SvgGoogleGemini from "@/components/icons/google-gemini"
import SvgMuse from "@/components/icons/muse"
import SvgOpenAI from "@/components/icons/openai"

import type { AIProviderId } from "../../types/ai-settings.types"

export const aiProviderOptions: {
  id: AIProviderId
  name: string
  description: string
  modelFamily: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  iconClassName: string
}[] = [
  {
    id: "openai",
    name: "OpenAI",
    description: "Powerful language and reasoning models.",
    modelFamily: "GPT models",
    icon: SvgOpenAI,
    iconClassName: "bg-emerald-500/10 text-emerald-600",
  },
  {
    id: "google",
    name: "Google Gemini",
    description: "Fast, multimodal models from Google.",
    modelFamily: "Gemini models",
    icon: SvgGoogleGemini,
    iconClassName: "bg-blue-500/10 text-blue-600",
  },
  {
    id: "anthropic",
    name: "Anthropic",
    description: "Claude models focused on helpful reasoning.",
    modelFamily: "Claude models",
    icon: SvgClaude,
    iconClassName: "bg-orange-500/10 text-orange-600",
  },
  {
    id: "meta",
    name: "Meta (Muse)",
    description: "Meta's Muse models through the Model API.",
    modelFamily: "Muse models",
    icon: SvgMuse,
    iconClassName: "bg-blue-500/10 text-blue-600",
  },
]
