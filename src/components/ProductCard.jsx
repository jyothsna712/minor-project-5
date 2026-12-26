import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../store/cartSlice'
import { toggleWish } from '../store/wishlistSlice'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const wished = useSelector((s) => s.wishlist.includes(product.id))
  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
      </Link>
      <small>{product.category}, rated {product.rating.toFixed(1)}</small>
      <strong>${product.price.toFixed(2)}</strong>
      <div className="row">
        <button onClick={() => dispatch(addItem(product))}>Add to cart</button>
        <button className="ghost" aria-pressed={wished} onClick={() => dispatch(toggleWish(product.id))}>
          {wished ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
    </article>
  )
}
