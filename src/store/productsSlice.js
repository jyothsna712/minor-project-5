import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { fetchProducts } from '../services/api'

export const loadProducts = createAsyncThunk('products/load', fetchProducts)

const slice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(loadProducts.pending, (s) => { s.status = 'loading'; s.error = null })
    b.addCase(loadProducts.fulfilled, (s, a) => { s.status = 'done'; s.items = a.payload })
    b.addCase(loadProducts.rejected, (s, a) => { s.status = 'failed'; s.error = a.error.message })
  },
})
export default slice.reducer
