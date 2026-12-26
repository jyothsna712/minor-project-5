import { createSlice } from '@reduxjs/toolkit'
import { read } from './storage'

const slice = createSlice({
  name: 'cart',
  initialState: read('cart', []),
  reducers: {
    addItem(state, { payload: p }) {
      const item = state.find((i) => i.id === p.id)
      if (item) item.qty += 1
      else state.push({ id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, qty: 1 })
    },
    changeQty(state, { payload: { id, by } }) {
      const item = state.find((i) => i.id === id)
      if (item) item.qty = Math.max(1, item.qty + by)
    },
    removeItem: (state, { payload }) => state.filter((i) => i.id !== payload),
  },
})
export const { addItem, changeQty, removeItem } = slice.actions
export const selectCount = (s) => s.cart.reduce((n, i) => n + i.qty, 0)
export const selectTotal = (s) => s.cart.reduce((n, i) => n + i.qty * i.price, 0)
export default slice.reducer
