import { useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'

const PER_PAGE = 12

export default function Products({ wishlistOnly = false }) {
  const items = useSelector((s) => s.products.items)
  const wishlist = useSelector((s) => s.wishlist)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const category = params.get('category') || ''
  const sort = params.get('sort') || ''

  const list = items.filter((p) =>
    (!wishlistOnly || wishlist.includes(p.id)) &&
    (!category || p.category === category) &&
    p.title.toLowerCase().includes(q.toLowerCase()))
  if (sort) list.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price))

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const page = Math.min(Number(params.get('page')) || 1, pages)

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    if (key !== 'page') next.delete('page')
    setParams(next)
  }

  return (
    <>
      <h1>{wishlistOnly ? 'Your wishlist' : q ? `Results for “${q}”` : 'All products'}</h1>
      <div className="row">
        <select aria-label="Category" value={category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All categories</option>
          {[...new Set(items.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => update('sort', e.target.value)}>
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {list.length === 0 && <p>No products here. Try another search or category, or save some items.</p>}
      <div className="grid">
        {list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {pages > 1 && (
        <div className="row pager">
          <button disabled={page === 1} onClick={() => update('page', String(page - 1))}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button disabled={page === pages} onClick={() => update('page', String(page + 1))}>Next</button>
        </div>
      )}
    </>
  )
}
