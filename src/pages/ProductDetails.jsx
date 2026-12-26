import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../store/cartSlice'

export default function ProductDetails() {
  const { id } = useParams()
  const product = useSelector((s) => s.products.items.find((p) => p.id === Number(id)))
  const dispatch = useDispatch()
  const [active, setActive] = useState(0)
  useEffect(() => { setActive(0) }, [id])

  if (!product) return <p>Product not found. <Link to="/products">Back to shop</Link></p>
  const before = product.price / (1 - product.discountPercentage / 100)
  return (
    <div className="details">
      <div>
        <img className="main-img" src={product.images[active] || product.thumbnail} alt={product.title} />
        <div className="row">
          {product.images.map((src, i) => (
            <button key={src} className="thumb" aria-pressed={i === active} onClick={() => setActive(i)}>
              <img src={src} alt={`View ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
      <div>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>${product.price.toFixed(2)} <s>${before.toFixed(2)}</s></h2>
        <p>{Math.round(product.discountPercentage)}% off. {product.availabilityStatus}.</p>
        <button onClick={() => dispatch(addItem(product))}>Add to cart</button>
      </div>
    </div>
  )
}
