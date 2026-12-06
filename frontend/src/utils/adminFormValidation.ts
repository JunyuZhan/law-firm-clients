const HTTP_URL_PATTERN = /^https?:\/\//i

export function isHttpUrl(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 500 || !HTTP_URL_PATTERN.test(trimmed) || /\s/.test(trimmed)) {
    return false
  }
  try {
    const url = new URL(trimmed)
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.hostname.length > 0
  } catch {
    return false
  }
}

export function isEmailAddress(value: string): boolean {
  const trimmed = value.trim()
  return trimmed.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
}

export function isHostName(value: string): boolean {
  const trimmed = value.trim()
  return trimmed.length > 0
    && trimmed.length <= 255
    && /^[A-Za-z0-9.-]+$/.test(trimmed)
    && !trimmed.startsWith('.')
    && !trimmed.endsWith('.')
    && !trimmed.includes('..')
}

export function isConfigKey(value: string): boolean {
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.length <= 100 && /^[A-Za-z0-9._:-]+$/.test(trimmed)
}

export function isLogoReference(value: string): boolean {
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > 500 || /\s/.test(trimmed)) {
    return false
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true
  }
  return isHttpUrl(trimmed)
}

export function isJsonText(value: string): boolean {
  try {
    JSON.parse(value)
    return true
  } catch {
    return false
  }
}

export function isNumericText(value: string): boolean {
  const trimmed = value.trim()
  return trimmed.length > 0 && Number.isFinite(Number(trimmed))
}

export function isTokenLike(value: string, maxLength = 64): boolean {
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.length <= maxLength && /^[A-Za-z0-9_-]+$/.test(trimmed)
}
