// Pure personal-feature logic (Matric last digit 3: Favourite items).
// Returns a new array without mutating the input array.
export function toggleFavouriteId(favourites, itemId) {
  if (favourites.includes(itemId)) {
    return favourites.filter((id) => id !== itemId)
  }

  return [...favourites, itemId]
}
