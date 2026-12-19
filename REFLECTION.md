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

1. From clicking Place order to seeing the new order on OrdersPage:
When I click Place order in `CheckoutForm`, `handlePlaceOrder` in `src/pages/CartPage.jsx` calls `placeOrders(user, cart, details)` in `src/services/orders.js`. `placeOrders` groups the cart lines by `vendorId` using a `Map`, creates one `orders/{orderId}` document per vendor inside a `writeBatch` with `status: 'Received'` and `createdAt: serverTimestamp()`, and commits the batch to Firestore. After `placeOrders` resolves, `CartPage` calls `clearCart()` and navigates to `/orders`. On `OrdersPage`, `useMyOrders` is already subscribed to `subscribeToMyOrders(user.uid, ...)` via `onSnapshot` inside `useEffect`, so Firestore pushes the new order documents straight to the callback and updates `orders` state without me calling `setOrders`.

2. Why `orders` is a top-level collection and copies `vendorName`, item `name`, and `price`:
`orders` sits at the top level so a student can fetch all of their orders across every vendor with one `where('studentUid', '==', uid)` query instead of querying inside every vendor's subcollection. Copying `vendorName` and each item's `name` and `price` onto the order document (denormalization) means `OrdersPage` doesn't need extra reads to render, and old receipts stay accurate even if a vendor later renames a dish or changes its price.

3. Personal feature (Digit 3 - Favourite items) Firestore path, fields, and read line:
Favourites are stored in `favourites/{uid}` with an `itemIds` array field (updated via `arrayUnion` / `arrayRemove` and `setDoc(..., { merge: true })` in `src/services/favourites.js`). The line that reads it live in `src/services/favourites.js` is:
```js
return onSnapshot(doc(db, 'favourites', uid), (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []), onError)
```

4. Bug note (for M2 Section 4.3):
- Expired test-mode rules: Seeding `/seed` failed at first with `Missing or insufficient permissions` because the Firestore test-mode expiry date had passed. Updating the rule in Firebase Console and publishing fixed it.
- `Vendor not found` on vendor pages: In `src/hooks/useVendor.js`, importing `subscribeToVendors` instead of `subscribeToVendor` and a typo (`loadinng` instead of `loading`) skipped the loading state and stopped `setVendor` from running. Fixing both got live vendor and menu updates working.

## Week 8

1. Automated tests and what bugs they catch (for M2 Section 4.1):
   - `src/__tests__/validation.test.js` tests `validateCheckout` for a valid order, all missing fields, and an out-of-hours pickup time (`23:15`) so empty forms or invalid pickup hours can't slip through.
   - `src/__tests__/MenuItemCard.test.jsx` checks that the dish name and formatted `RM 7.50` price render, clicking `Add to cart` calls `onAdd` with the item, and unavailable items show a disabled `Sold out` button. This catches broken click handlers, bad currency formatting, or letting students add sold-out dishes.
   - `src/__tests__/ProtectedRoute.test.jsx` mocks `useAuth` to verify guests are redirected from `/orders` to `/login` while signed-in users see `/orders`, so auth-guard changes don't accidentally expose private pages.
   - `src/__tests__/features.test.js` tests `toggleFavouriteId` (digit 3 personal feature) for adding, removing, toggling twice, and not mutating the input array.

2. Firebase Hosting deployment steps, live URL, and problem hit (for M2 Section 4.2):
   - Ran `firebase login`, checked project `campuseats-2410063` with `firebase projects:list`, set up `firebase.json` (`public: "dist"`, SPA rewrite `** -> /index.html`, and keeping `firestore.rules`) and `.firebaserc`, built with `npm run build`, and deployed with `firebase deploy --only hosting`.
   - Live URL: `https://campuseats-2410063.web.app`.
   - One problem hit: Refreshing nested routes like `/orders` on a static host returns a 404 unless the `** -> /index.html` rewrite is in `firebase.json`, so I made sure that rewrite was configured alongside `firestore.rules` before deploying.

3. One decision from Weeks 5–8 I would make differently now (for M2 Section 4.4):
   - I would move pure logic like `validateCheckout` and `toggleFavouriteId` into their own files (`src/validation.js`, `src/features.js`) back in Weeks 3–6 instead of keeping them inside components. Having them separate from React and Firebase makes them easy to unit test in Vitest, and UI edits are less likely to break checkout or favourites rules.
