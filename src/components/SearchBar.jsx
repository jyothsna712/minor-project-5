import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState('')
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch(text.trim()) }}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search by name" aria-label="Search products" />
      <button>Search</button>
    </form>
  )
}
