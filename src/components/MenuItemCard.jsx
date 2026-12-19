import { memo } from 'react'
import { Link } from 'react-router'

function MenuItemCard({ item, onAdd, user, isFavourite, onToggleFavourite }) {
  return (
    <article className="card menu-card">
      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      {user ? <button
        type="button"
        aria-pressed={isFavourite}
        onClick={() => onToggleFavourite(item.id)}
      >
        {isFavourite ? '★ Remove favourite' : '☆ Add favourite'}
      </button> : <Link to="/login">Log in to save favourites</Link>}
      <button className="btn" disabled={!item.available} onClick={() => onAdd(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)
