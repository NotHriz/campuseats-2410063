# AI usage log

## Week 1
- Tool(s): NONE
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): ChatGPT Codex
- What I asked for: Why is my screen white?
- What I kept, changed or rejected, and why: I was missing `export default MenuItemCard` at the bottom of MenuItemCard.jsx
- One thing the AI got wrong and how I fixed it:

## Week 3

### Formatting and blank-page debugging
- Tool(s): ChatGPT Codex
- What I asked for: Help placing the vendor and menu JSX in `App.jsx`, fixing indentation, and finding why the page rendered blank.
- What I kept, changed or rejected, and why: Fixed the missing imports and undefined variables it pointed out, moved the shared return outside the menu branch, and cleaned up a nested `<main>` and duplicate footer after reviewing the diff.
- One thing the AI got wrong and how I fixed it: It told me to drop the loading and error branches because the data was imported directly at first. I checked the lab sheet, kept those branches, and wired up the fetch logic.

### Inline code completion
- Tool(s): GitHub Copilot
- What I asked for: Inline completions while writing the lab code.
- What I kept, changed or rejected, and why: Accepted small boilerplate completions as I typed and skipped anything that didn't match my component props or state names.
- One thing the AI got wrong and how I fixed it: Nothing notable came up here.

### Vendor JSON data
- Tool(s): ChatGPT Codex
- What I asked for: Help formatting my three vendors into valid JSON, picking categories for the extra dishes, and marking most of my items as available.
- What I kept, changed or rejected, and why: Kept the `Porridge`, `Sides`, and `Sizzling` categories and the availability flags in `vendors.json`, with 10 of my 12 items marked available, then verified the JSON structure myself.
- One thing the AI got wrong and how I fixed it: It assumed the sample matric number at first and suggested the spice-filter feature. Once I checked my vendor ID against matric number `2410063`, I switched to the favourites feature.

### B2: Fetching vendors
- Tool(s): ChatGPT Codex
- What I asked for: Examples for fetching `vendors.json` in `useEffect` with loading, error, retry, cleanup, and selecting the first vendor.
- What I kept, changed or rejected, and why: Added the `response.ok` check, `AbortController` cleanup, and `reloadKey` retry trigger to `App.jsx` so failed fetches could be retried cleanly.
- One thing the AI got wrong and how I fixed it: Its earlier suggestion to remove the loading and error branches conflicted with B2, so I followed the lab PDF instead.

### B3-B4: Cart review
- Tool(s): ChatGPT Codex
- What I asked for: A review of `handleChangeQty`, `handleRemove`, and the B3 requirements, plus why my cart shape needed to change.
- What I kept, changed or rejected, and why: Switched the cart state to store `{ item, qty }` lines so repeated adds merge together, then wired up the plus/remove buttons, totals, and cart badge count.
- One thing the AI got wrong and how I fixed it: The review caught that my first add handler was pushing raw items instead of `{ item, qty }` lines, which broke quantity updates until I changed it.

### B5: Checkout validation and confirmation
- Tool(s): ChatGPT Codex
- What I asked for: Examples for B5 checkout validation and confirmation, then help debugging why my error messages weren't showing.
- What I kept, changed or rejected, and why: Added mahallah and pickup-time validation, a controlled time input, per-field error text, and `lastOrder` confirmation showing pickup time and total (saved before clearing the cart).
- One thing the AI got wrong and how I fixed it: The B5 logic itself worked, though when I edited `validate` I accidentally dropped the local `errors` object, name check, and `return errors`. Restoring those made the messages appear.

### B6: Favourite items
- Tool(s): ChatGPT Codex
- What I asked for: Help understanding feature 3 and debugging why my favourite button wasn't toggling.
- What I kept, changed or rejected, and why: Kept favourite item IDs in `App`, toggled them without mutating state, filtered the visible menu from that list, and passed `isFavourite` and `onToggleFavourite` down through `MenuList` to `MenuItemCard`.
- One thing the AI got wrong and how I fixed it: Beyond the earlier wrong-matric-number feature guess, debugging showed a singular/plural setter typo, `handleToggleFavourite` nested inside `handlePlaceOrder`, and missing props on `MenuItemCard`. I moved the handler out and passed the props down.

### Final review and AI log
- Tool(s): ChatGPT Codex
- What I asked for: A checklist comparing my code against the lab PDF, a formatting pass on `App.jsx`, and help summarizing my Week 3 notes.
- What I kept, changed or rejected, and why: Used the checklist to verify pushed commits and the `week-3` tag, ran lint and build checks, and tested retry, cart updates, validation, confirmation, and favourites in the browser.
- One thing the AI got wrong and how I fixed it: Passing build and lint didn't prove the UI worked at runtime, so I went through each flow manually in the browser to be sure.

## Week 4

- Tool(s): ChatGPT Codex
- What I asked for: Guidance on refactoring into custom hooks, shared context, and React Router, plus code reviews when I hit an import error on `OrdersPage`.
- What I kept, changed or rejected, and why: Built `useLocalStorage`, `useVendors`, `useCart`, `CartProvider`, `Layout` with `Outlet`, and the five main routes, replacing screen-switching callbacks with `Link`, `NavLink`, `useParams`, and `useNavigate`. Moved favourites into the cart context, persisted the IDs, added `/favourites`, and tested the routes in the browser before committing and tagging `week-4`.
- One thing the AI got wrong and how I fixed it: Build and lint passed even though some routing cleanup was still incomplete. A source review flagged leftover vendor/header buttons, a duplicate provider, stale variable names, and the `OrdersPage` filename mismatch, which I fixed before tagging.

### M1 menu description correction
- Tool(s): ChatGPT Codex
- What I asked for: Help drafting short menu descriptions for my vendor items before the M1 deadline and moving the `react-done` tag to the updated commit.
- What I kept, changed or rejected, and why: Drafted descriptions from the 12 Bubur Bakar dish names and reviewed them against the actual menu, keeping all prices, IDs, availability flags, and other vendors' data unchanged.
- One thing the AI got wrong and how I fixed it: Nothing broke here, though I made sure to double-check the generated copy against each dish name.

## Week 5

- Tool(s): ChatGPT Codex
- What I asked for: Guidance setting up Firebase Auth with `AuthProvider`, login/register pages, protected routes, header auth controls, and per-user favourites.
- What I kept, changed or rejected, and why: Built the `AuthContext` flow with Firebase sign-in, registration validation, logout, protected routes, and guest login links, and updated favourites to save under `ce-favs-<uid>` per signed-in user.
- One thing the AI got wrong and how I fixed it: The AI initially edited `dist/api/vendors.json` instead of `public/api/vendors.json` where Vite actually serves the JSON from, so I moved the update into the `public` file.

## Week 6

- Tool(s): Antigravity
- What I asked for: Guidance through Firestore setup, seeding, live vendor/menu listeners, orders CRUD (`orders.js`, `useMyOrders.js`, `OrderStatus.jsx`, `OrderActions.jsx`), and moving favourites into Firestore (`favourites.js`).
- What I kept, changed or rejected, and why: Split the app into three layers (`src/services/` for Firestore calls, `src/hooks/` for `onSnapshot` listeners with `useEffect` cleanup, and `src/pages/` plus `src/components/` for UI) across B1–B6 and verified the live updates in the browser.
- One thing the AI got wrong and how I fixed it: `FavouritesPage.jsx` was still reading `vendor.menu` from `vendors`, which no longer existed once menus moved to the `menu` subcollection. I updated `FavouritesPage.jsx` to subscribe to each vendor's `menu` subcollection with `subscribeToMenu`.

## Week 8

- Tool(s): Antigravity
- What I asked for: Help structuring the Week 8 performance tweaks, extracting pure functions for Vitest + React Testing Library, and setting up `firebase.json` for Firebase Hosting.
- What I kept, changed or rejected, and why: Added `memo` on `MenuItemCard`, `useCallback` and `useMemo` in `CartProvider`, and `React.lazy` with `Suspense` for `DashboardPage`, `AdminPage`, and `SeedPage`. Extracted `validateCheckout` and `toggleFavouriteId` into pure modules for unit tests and deployed `dist` to Firebase Hosting.
- One thing the AI got wrong and how I fixed it: When updating `firebase.json` for hosting, I had to make sure the existing `firestore.rules` entry stayed in place alongside the `** -> /index.html` SPA rewrite so refreshing nested routes wouldn't 404.


## Week 9

- Tool(s): Antigravity
- What I asked for: Help implementing the Week 9 PWA setup (icons, `manifest.webmanifest`, loading shell in `index.html`, hand-written `public/sw.js`, `useInstallPrompt` hook, `Install app` button in `Header.jsx`, `firebase.json` `no-cache` header, and the Digit 3 `My favourites` manifest shortcut).
- What I kept, changed or rejected, and why: Kept the four PNG icons in `public/icons/`, added the manifest with `maskable` icon and both `My orders` and `My favourites` shortcuts, wrote `public/sw.js` to cache the shell plus hashed `/assets/` files while bypassing `/__/`, and added `useInstallPrompt` to `Header.jsx`. Kept the existing `@media (max-width: 640px)` mobile header rule in `src/index.css` instead of duplicating it.
- One thing the AI got wrong and how I fixed it: Checked `src/index.css` before appending the Lab 9 mobile header media query and saw the `@media (max-width: 640px)` block was already present, so I only added `.install-btn` to avoid duplicate CSS rules.
