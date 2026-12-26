import { createSlice } from '@reduxjs/toolkit'
import { read } from './storage'

const slice = createSlice({
  name: 'wishlist',
  initialState: read('wishlist', []),
  reducers: {
    toggleWish: (state, { payload }) =>
      state.includes(payload) ? state.filter((id) => id !== payload) : [...state, payload],
  },
})
export const { toggleWish } = slice.actions
export default slice.reducer
