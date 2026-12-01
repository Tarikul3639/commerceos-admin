interface ChatRequestError extends Error {
  statusCode?: number
  responseBody?: string
}

interface APIErrorBody {
  message?: string | string[]
  retryAfterSeconds?: number
}

export function getAssistantErrorMessage(error: Error): string {
  const requestError = error as ChatRequestError

  if (requestError.statusCode === 429) {
    const body = parseErrorBody(
      requestError.responseBody ?? requestError.message
    )
    const retryAfter = body?.retryAfterSeconds

    return typeof retryAfter === "number" && retryAfter > 0
      ? `You've reached the AI assistant request limit. Please try again in about ${retryAfter} seconds.`
      : "You've reached the AI assistant request limit. Please try again later."
  }

  return "The assistant couldn't complete your request. Please try again."
}

function parseErrorBody(value: string): APIErrorBody | null {
  try {
    const parsed: unknown = JSON.parse(value)
    if (typeof parsed !== "object" || parsed === null) return null
    return parsed as APIErrorBody
  } catch {
    return null
  }
}
