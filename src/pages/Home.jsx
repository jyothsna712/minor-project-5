import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const items = useSelector((s) => s.products.items)
  const featured = [...items].sort((a, b) => b.rating - a.rating).slice(0, 4)
  return (
    <>
      <section className="hero">
        <h1>Everyday things, picked off the top shelf.</h1>
        <p>Browse {items.length} products, from beauty to kitchen.</p>
        <Link to="/products" className="button">Shop all products</Link>
      </section>
      <h2>Featured products</h2>
      <div className="grid">{featured.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  )
}
