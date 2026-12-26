import { configureStore } from '@reduxjs/toolkit'
import products from './productsSlice'
import cart from './cartSlice'
import wishlist from './wishlistSlice'
import { write } from './storage'

export const store = configureStore({ reducer: { products, cart, wishlist } })
store.subscribe(() => {
  write('cart', store.getState().cart)
  write('wishlist', store.getState().wishlist)
})
