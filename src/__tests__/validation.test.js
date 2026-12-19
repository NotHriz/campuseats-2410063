import { describe, expect, it } from 'vitest'
import { validateCheckout } from '../validation.js'

describe('validateCheckout', () => {
  it('returns no errors for a complete valid order', () => {
    const errors = validateCheckout({
      name: 'Mukhriz',
      mahallah: 'Ali',
      pickupTime: '12:30',
    })
    expect(errors).toEqual({})
  })

  it('returns errors for all missing fields', () => {
    const errors = validateCheckout({
      name: '  ',
      mahallah: '',
      pickupTime: '',
    })
    expect(errors.name).toBeDefined()
    expect(errors.mahallah).toBeDefined()
    expect(errors.pickupTime).toBeDefined()
  })

  it('rejects a pickup time outside opening hours', () => {
    const errors = validateCheckout({
      name: 'Mukhriz',
      mahallah: 'Ali',
      pickupTime: '23:15',
    })
    expect(errors.pickupTime).toMatch(/between/)
  })
})
