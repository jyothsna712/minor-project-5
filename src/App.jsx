import { useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loadProducts } from './store/productsSlice'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'

export default function App() {
  const dispatch = useDispatch()
  const { status, error } = useSelector((s) => s.products)
  useEffect(() => { dispatch(loadProducts()) }, [dispatch])

  let content = (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/wishlist" element={<Products wishlistOnly />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
    </Routes>
  )
  if (status === 'idle' || status === 'loading') content = <p role="status">Loading products…</p>
  if (status === 'failed') content = (
    <div role="alert"><p>{error}. Check your connection.</p>
      <button onClick={() => dispatch(loadProducts())}>Try again</button></div>
  )
  return (<><Navbar /><main>{content}</main></>)
}
