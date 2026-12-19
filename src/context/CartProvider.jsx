import { useEffect, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import {
  setFavouriteItem,
  subscribeToFavourites,
} from '../services/favourites.js'

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [cloudFavourites, setCloudFavourites] = useState([])
  const favourites = user ? cloudFavourites : []

  useEffect(() => {
    if (!user) return

    const unsubscribe = subscribeToFavourites(
      user.uid,
      setCloudFavourites,
      (err) => console.error('Favourites listener error:', err)
    )

    return unsubscribe
  }, [user])

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce(
    (sum, line) => sum + line.item.price * line.qty,
    0
  )

  function addToCart(item) {
    setCart((previous) => {
      const existing = previous.find((line) => line.item.id === item.id)

      if (existing) {
        return previous.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...previous, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((previous) =>
      previous
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((previous) =>
      previous.filter((line) => line.item.id !== itemId)
    )
  }

  function clearCart() {
    setCart([])
  }

  function toggleFavourite(itemId) {
    if (!user) return

    const isAdding = !favourites.includes(itemId)
    setFavouriteItem(user.uid, itemId, isAdding).catch((err) =>
      console.error('Could not update favourite:', err)
    )
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        count,
        total,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
        favourites,
        toggleFavourite,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
