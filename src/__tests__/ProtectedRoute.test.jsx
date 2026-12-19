import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import ProtectedRoute from '../components/ProtectedRoute.jsx'
import { useAuth } from '../hooks/useAuth.js'

vi.mock('../hooks/useAuth.js', () => ({
  useAuth: vi.fn(),
}))

function renderOrdersRoute() {
  return render(
    <MemoryRouter initialEntries={['/orders']}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/orders" element={<p>Orders page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

describe('ProtectedRoute', () => {
  it('redirects a guest to /login', () => {
    useAuth.mockReturnValue({ user: null, loading: false })
    renderOrdersRoute()
    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('renders protected content for a signed-in user', () => {
    useAuth.mockReturnValue({ user: { uid: 'u1' }, loading: false })
    renderOrdersRoute()
    expect(screen.getByText('Orders page')).toBeInTheDocument()
  })
})
