# Shelf: E-commerce Frontend with Redux Toolkit

Web Development, Week 05 Minor Project.

Shelf is a responsive online store built with React. Users can browse products, search and filter them, view details and manage a shopping cart.

**Live demo:** _add your Vercel link here_

## Features

- Home page with navigation, search bar and top-rated featured products
- Product grid with image, name, price, category and rating
- Search by name, filter by category and sort by price
- Product details page with image gallery, description and discount
- Cart: add, remove, change quantity, total items and total price
- Loading and error states, with a retry button
- Mobile, tablet and desktop layouts

**Bonus features:** wishlist, dark mode, pagination, and cart and wishlist saved in local storage.

## Tech stack

- React 18 (functional components and hooks)
- Redux Toolkit and React Redux
- React Router
- Vite
- CSS
- [DummyJSON API](https://dummyjson.com) for product data

## Getting started

You need Node.js and an internet connection.

```bash
git clone https://github.com/jyothsna712/minor-project-5.git
cd minor-project-5
npm install
npm run dev
```

Open `http://localhost:5173`. To create a production build, run `npm run build`.

## Folder structure

```
src/
├── assets/       styles
├── components/   Navbar, SearchBar, ProductCard
├── pages/        Home, Products, ProductDetails, Cart
├── services/     API requests
├── store/        Redux store, slices and storage helpers
├── App.jsx       routes, loading and error states
└── main.jsx      entry point
```

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/products` | All products |
| `/products/:id` | Product details |
| `/wishlist` | Saved products |
| `/cart` | Shopping cart |

## State management

| Slice | Holds |
|---|---|
| `products` | Product list, loading status and error, fetched with `createAsyncThunk` |
| `cart` | Cart items and quantities |
| `wishlist` | IDs of saved products |

Cart totals are calculated with selectors instead of being stored. A store subscription saves the cart and wishlist to local storage.

## Author

Jyothsna Karanam ([@jyothsna712](https://github.com/jyothsna712))
