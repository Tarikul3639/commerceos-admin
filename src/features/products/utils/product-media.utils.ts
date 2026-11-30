export type VideoProvider = "YOUTUBE" | "FACEBOOK" | "TIKTOK" | "DIRECT"

export interface ProductVideoEmbed {
  provider: VideoProvider
  src: string
  kind: "iframe" | "video"
}

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
])
const FACEBOOK_HOSTS = new Set([
  "facebook.com",
  "www.facebook.com",
  "m.facebook.com",
  "fb.watch",
])
const TIKTOK_HOSTS = new Set(["tiktok.com", "www.tiktok.com"])

function getYouTubeId(url: URL): string | null {
  const segments = url.pathname.split("/").filter(Boolean)
  if (url.hostname === "youtu.be") return segments[0] ?? null
  if (url.pathname === "/watch") return url.searchParams.get("v")
  return ["shorts", "live", "embed"].includes(segments[0])
    ? (segments[1] ?? null)
    : null
}

function getTikTokId(url: URL): string | null {
  const segments = url.pathname.split("/").filter(Boolean)
  return segments[0]?.startsWith("@") &&
    segments[1] === "video" &&
    /^\d+$/.test(segments[2] ?? "")
    ? segments[2]
    : null
}

export function getVideoProvider(value: string): VideoProvider | null {
  try {
    const url = new URL(value)
    if (url.protocol !== "https:") return null
    const host = url.hostname.toLowerCase()
    const segments = url.pathname.split("/").filter(Boolean)

    if (YOUTUBE_HOSTS.has(host)) return getYouTubeId(url) ? "YOUTUBE" : null

    if (FACEBOOK_HOSTS.has(host)) {
      const isVideo =
        ["videos", "watch", "reel", "reels"].some((part) =>
          segments.includes(part)
        ) ||
        (host === "fb.watch" && segments.length > 0) ||
        (segments[0] === "share" && ["v", "r"].includes(segments[1]))
      return isVideo ? "FACEBOOK" : null
    }

    if (TIKTOK_HOSTS.has(host)) return getTikTokId(url) ? "TIKTOK" : null

    return /\.(mp4|webm)$/i.test(url.pathname) ? "DIRECT" : null
  } catch {
    return null
  }
}

export function getProductVideoEmbed(value: string): ProductVideoEmbed | null {
  const provider = getVideoProvider(value)
  if (!provider) return null
  if (provider === "DIRECT") return { provider, kind: "video", src: value }

  const url = new URL(value)
  if (provider === "YOUTUBE") {
    const id = getYouTubeId(url)
    return id
      ? {
          provider,
          kind: "iframe",
          src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
        }
      : null
  }

  if (provider === "FACEBOOK") {
    return {
      provider,
      kind: "iframe",
      src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(value)}&show_text=false&width=1280`,
    }
  }

  const id = getTikTokId(url)
  return id
    ? {
        provider,
        kind: "iframe",
        src: `https://www.tiktok.com/player/v1/${encodeURIComponent(id)}`,
      }
    : null
}

export function isSupportedVideoUrl(value: string): boolean {
  return getVideoProvider(value) !== null
}
