import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useVendors } from '../hooks/useVendors.js'
import { subscribeToMenu } from '../services/vendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function FavouritesPage() {
  const { favourites, toggleFavourite } = useCart()
  const { vendors, loading, error, reload } = useVendors()
  const [menusByVendor, setMenusByVendor] = useState({})

  useEffect(() => {
    if (vendors.length === 0) return

    const unsubscribes = vendors.map((vendor) =>
      subscribeToMenu(
        vendor.id,
        (items) =>
          setMenusByVendor((prev) => ({
            ...prev,
            [vendor.id]: items.map((item) => ({
              ...item,
              vendorName: vendor.name,
              vendorOwnerUid: vendor.ownerUid ?? null,
            })),
          })),
        (err) => console.error('Menu listener error:', err)
      )
    )

    return () => unsubscribes.forEach((unsub) => unsub())
  }, [vendors])

  if (loading) return <Loading />

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  const favouriteItems = vendors
    .flatMap((vendor) => menusByVendor[vendor.id] ?? [])
    .filter((item) => favourites.includes(item.id))

  return (
    <>
      <h2 className="section-title">My favourites</h2>

      {favouriteItems.length === 0 ? (
        <section className="card">
          <p>No favourites yet. Favourite an item from a vendor’s menu.</p>
          <Link to="/">Browse vendors</Link>
        </section>
      ) : (
        <MenuList
          items={favouriteItems}
          favourites={favourites}
          onToggleFavourite={toggleFavourite}
        />
      )}
    </>
  )
}

export default FavouritesPage
