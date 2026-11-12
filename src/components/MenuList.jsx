import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

function MenuList({ items, favourites, onToggleFavourite }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  if (items.length === 0) {
    return <p className="muted">No items match this view</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={addToCart} user={user} isFavourite={favourites.includes(item.id)} onToggleFavourite={onToggleFavourite} />
      ))}
    </div>
  )
}

export default MenuList
