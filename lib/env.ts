function stripEnvQuotes(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim()
  }
  return trimmed
}

export function getApiBaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL
  if (!url) return ""
  return stripEnvQuotes(url).replace(/\/$/, "")
}

export function getAccountId(): string {
  const id =
    process.env.ACCOUNT_ID ?? process.env.NEXT_PUBLIC_ACCOUNT_ID
  if (!id) return ""
  return stripEnvQuotes(id)
}
