# Week 1 reflection
 
1. What is the difference between building a UI imperatively (plain DOM code) and 
declaratively (React)?

Building a UI imperatively has the disadvantage of refreshing and repainting the whole page when things changes which is a quite expensive operation. Comperatively, React uses vdom to render the next state,compares to current dom, and does granular updates based on the diff
 
2. Why must a component name start with a capital letter?

Compiler treats lowercase name as literal string for example < myComponents \>, the compiler will try to look for the html tage 'myComponents' which obviosly does not exists.
 
3. What does a fragment <>...</> do, and why not just use a <div>?

Fragment lets us group elements without using wrapper node. Fragments can also accept refs, which enable interacting with underlying DOM nodes without adding wrapper elements. Using <div></div> results in actual HTML difference.
 
4. Name one benefit of splitting the UI into small components.

Scalability, enabling re-use without affecting any other components.


## Week 6

1. **From clicking Place order to seeing the new order on OrdersPage:**
When I click **Place order** in `CheckoutForm`, `handlePlaceOrder` in `src/pages/CartPage.jsx` calls `placeOrders(user, cart, details)` in `src/services/orders.js`. `placeOrders` groups the cart lines by `vendorId` using a `Map`, creates one `orders/{orderId}` document per vendor inside a `writeBatch` with `status: 'Received'` and `createdAt: serverTimestamp()`, and commits the batch to Firestore. After `placeOrders` resolves, `CartPage` calls `clearCart()` and navigates to `/orders`. On `OrdersPage`, the `useMyOrders` hook is already subscribed to `subscribeToMyOrders(user.uid, ...)` via `onSnapshot` inside `useEffect`, so Firestore automatically pushes the new order document(s) to the callback and updates `orders` state—meaning I never call `setOrders` myself.

2. **Why `orders` is a top-level collection and copies `vendorName`, item `name`, and `price`:**
`orders` is a top-level collection because a student's order list needs to query all of their orders across every vendor in one `where('studentUid', '==', uid)` query, rather than searching inside every vendor's subcollection. Copying `vendorName` and each item's `name` and `price` onto the order document (denormalization) avoids extra reads when rendering `OrdersPage` and preserves an accurate receipt even if a vendor later renames a dish or changes its price.

3. **Personal feature (Digit 3 – Favourite items) Firestore path, fields, and read line:**
Favourites are stored in `favourites/{uid}` with an `itemIds` array field (updated via `arrayUnion` / `arrayRemove` and `setDoc(..., { merge: true })` in `src/services/favourites.js`). The line that reads it live in `src/services/favourites.js` is:
```js
return onSnapshot(doc(db, 'favourites', uid), (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []), onError)
```

4. **Bug note (for M2 Section 4.3):**
- **Expired test-mode rules:** Seeding `/seed` initially failed with `Missing or insufficient permissions` because the Firestore test-mode rule date had passed; updating the rule in Firebase Console and publishing fixed it.
- **`Vendor not found` on vendor pages:** In `src/hooks/useVendor.js`, importing `subscribeToVendors` instead of `subscribeToVendor` and a typo (`loadinng` instead of `loading`) skipped the loading state and prevented `setVendor` from running; fixing both made live vendor and menu updates work.
