# Shelf: E-commerce frontend (Week 05 Minor Project)

React 18, Redux Toolkit, React Router and Vite, with product data from the DummyJSON API.

## Run
    npm install
    npm run dev

## Features
- Home with featured (top-rated) products, navigation and search
- Product grid with category filter, price sort and pagination
- Details page with image gallery
- Cart: add, remove, change quantity, total items and price
- Wishlist, dark mode, cart saved in localStorage
- Loading and error states, responsive layout

## Structure
    src/components  reusable UI
    src/pages       routed screens
    src/store       Redux store, slices, selectors
    src/services    API calls
    src/assets      styles

## State
`products` is loaded with `createAsyncThunk`. `cart` and `wishlist` are slices saved through `store.subscribe`. Totals are derived by selectors, not stored.

## Deploy
Import the repository into Vercel. `vercel.json` keeps routes working on refresh.
