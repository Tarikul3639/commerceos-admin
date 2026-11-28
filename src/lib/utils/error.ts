export interface ApiErrorResponse {
  statusCode?: number
  message?: string | string[]
  error?: string
  code?: string
  lockedUntil?: string
}

export function getErrorMessage(error: unknown): string {
  if (!error) {
    return "Something went wrong."
  }

  if (typeof error === "string") {
    return error
  }

  if (error instanceof Error) {
    return error.message
  }

  if (typeof error === "object" && error !== null) {
    const value = error as {
      data?: ApiErrorResponse
      message?: string | string[]
    }

    const data = value.data

    if (data?.message) {
      return Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message
    }

    if (value.message) {
      return Array.isArray(value.message)
        ? value.message.join(", ")
        : value.message
    }
  }

  return "Something went wrong."
}

/**
 * Formats login lockout deadlines in the viewer's local timezone rather than
 * exposing the API's machine-readable ISO timestamp to the user.
 */
export function getLoginErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const response = error as { data?: ApiErrorResponse }
    const data = response.data

    if (data?.code === "ACCOUNT_LOCKED") {
      const deadline = data.lockedUntil ? new Date(data.lockedUntil) : null

      if (deadline && !Number.isNaN(deadline.getTime())) {
        const readableDeadline = new Intl.DateTimeFormat(undefined, {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(deadline)

        return `Too many unsuccessful login attempts. Your account is temporarily locked. Please try again after ${readableDeadline}.`
      }

      return "Too many unsuccessful login attempts. Your account is temporarily locked. Please try again later."
    }
  }

  return getErrorMessage(error)
}
