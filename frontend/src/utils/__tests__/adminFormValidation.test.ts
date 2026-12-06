import { describe, expect, it } from 'vitest'
import {
  isConfigKey,
  isEmailAddress,
  isHostName,
  isHttpUrl,
  isJsonText,
  isLogoReference,
  isNumericText,
  isTokenLike,
} from '../adminFormValidation'

describe('adminFormValidation', () => {
  it('accepts http and https urls and rejects other schemes', () => {
    expect(isHttpUrl('https://client.example.com/portal')).toBe(true)
    expect(isHttpUrl('http://localhost:8080')).toBe(true)
    expect(isHttpUrl('ftp://example.com')).toBe(false)
    expect(isHttpUrl('javascript:alert(1)')).toBe(false)
    expect(isHttpUrl('not a url')).toBe(false)
  })

  it('checks email, host, config key and logo references', () => {
    expect(isEmailAddress('noreply@example.com')).toBe(true)
    expect(isEmailAddress('bad@')).toBe(false)
    expect(isHostName('smtp.example.com')).toBe(true)
    expect(isHostName('smtp example.com')).toBe(false)
    expect(isConfigKey('callback.law-firm-url')).toBe(true)
    expect(isConfigKey('含中文')).toBe(false)
    expect(isConfigKey('a'.repeat(101))).toBe(false)
    expect(isLogoReference('/logo.png')).toBe(true)
    expect(isLogoReference('https://cdn.example.com/logo.png')).toBe(true)
    expect(isLogoReference('logo.png')).toBe(false)
  })

  it('checks json, numbers and provider tokens', () => {
    expect(isJsonText('{"enabled":true}')).toBe(true)
    expect(isJsonText('{')).toBe(false)
    expect(isNumericText('0')).toBe(true)
    expect(isNumericText('12.5')).toBe(true)
    expect(isNumericText('')).toBe(false)
    expect(isNumericText('1e')).toBe(false)
    expect(isTokenLike('SMS_123456')).toBe(true)
    expect(isTokenLike('模板')).toBe(false)
  })
})
