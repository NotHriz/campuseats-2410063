import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import MenuItemCard from '../components/MenuItemCard.jsx'

const sampleItem = {
  id: 'bubur-ayam',
  name: 'Bubur Bakar Ayam',
  category: 'Porridge',
  description: 'Charcoal-grilled chicken porridge.',
  price: 7.5,
  available: true,
}

describe('MenuItemCard', () => {
  it('renders item name and formatted price', () => {
    render(
      <MemoryRouter>
        <MenuItemCard
          item={sampleItem}
          onAdd={vi.fn()}
          user={null}
          isFavourite={false}
          onToggleFavourite={vi.fn()}
        />
      </MemoryRouter>
    )

    expect(screen.getByText('Bubur Bakar Ayam')).toBeInTheDocument()
    expect(screen.getByText('RM 7.50')).toBeInTheDocument()
  })

  it('calls onAdd with the item when Add to cart is clicked', async () => {
    const user = userEvent.setup()
    const handleAdd = vi.fn()

    render(
      <MemoryRouter>
        <MenuItemCard
          item={sampleItem}
          onAdd={handleAdd}
          user={{ uid: 'u1' }}
          isFavourite={false}
          onToggleFavourite={vi.fn()}
        />
      </MemoryRouter>
    )

    await user.click(screen.getByRole('button', { name: /add to cart/i }))
    expect(handleAdd).toHaveBeenCalledTimes(1)
    expect(handleAdd).toHaveBeenCalledWith(sampleItem)
  })

  it('disables the button and shows Sold out when unavailable', () => {
    render(
      <MemoryRouter>
        <MenuItemCard
          item={{ ...sampleItem, available: false }}
          onAdd={vi.fn()}
          user={null}
          isFavourite={false}
          onToggleFavourite={vi.fn()}
        />
      </MemoryRouter>
    )

    const button = screen.getByRole('button', { name: /sold out/i })
    expect(button).toBeDisabled()
  })
})
