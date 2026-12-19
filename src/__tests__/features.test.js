import { describe, expect, it } from 'vitest'
import { toggleFavouriteId } from '../features.js'

describe('toggleFavouriteId', () => {
  it('adds an item id when it is not yet a favourite', () => {
    const initial = ['item-1']
    const result = toggleFavouriteId(initial, 'item-2')
    expect(result).toEqual(['item-1', 'item-2'])
    expect(initial).toEqual(['item-1'])
  })

  it('removes an item id when it is already a favourite', () => {
    const initial = ['item-1', 'item-2']
    const result = toggleFavouriteId(initial, 'item-1')
    expect(result).toEqual(['item-2'])
    expect(initial).toEqual(['item-1', 'item-2'])
  })

  it('returns to the original set when toggled twice', () => {
    const initial = ['item-1']
    const once = toggleFavouriteId(initial, 'item-2')
    const twice = toggleFavouriteId(once, 'item-2')
    expect(twice).toEqual(initial)
  })
})
