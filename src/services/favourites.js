import { arrayRemove, arrayUnion, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'favourites', uid),
    (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []),
    onError,
  )
}

export function setFavouriteItem(uid, itemId, isAdding) {
  return setDoc(
    doc(db, 'favourites', uid),
    { itemIds: isAdding ? arrayUnion(itemId) : arrayRemove(itemId) },
    { merge: true },
  )
}
