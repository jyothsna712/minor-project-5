import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCount } from '../store/cartSlice'
import { read, write } from '../store/storage'
import SearchBar from './SearchBar'

export default function Navbar() {
  const count = useSelector(selectCount)
  const navigate = useNavigate()
  const [dark, setDark] = useState(() => read('dark', false))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    write('dark', dark)
  }, [dark])
  return (
    <header>
      <NavLink to="/" className="logo">Shelf</NavLink>
      <SearchBar onSearch={(q) => navigate(`/products?q=${encodeURIComponent(q)}`)} />
      <nav>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/wishlist">Wishlist</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
        <button className="ghost" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</button>
      </nav>
    </header>
  )
}
