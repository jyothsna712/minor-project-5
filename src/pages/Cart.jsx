import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { changeQty, removeItem, selectCount, selectTotal } from '../store/cartSlice'

export default function Cart() {
  const cart = useSelector((s) => s.cart)
  const count = useSelector(selectCount)
  const total = useSelector(selectTotal)
  const dispatch = useDispatch()
  if (!cart.length) return <p>Your cart is empty. <Link to="/products">Browse products</Link></p>
  return (
    <>
      <h1>Your cart</h1>
      {cart.map((i) => (
        <div className="line" key={i.id}>
          <img src={i.thumbnail} alt="" />
          <div><Link to={`/products/${i.id}`}>{i.title}</Link><br />${i.price.toFixed(2)}</div>
          <div className="row">
            <button aria-label="Decrease quantity" disabled={i.qty === 1} onClick={() => dispatch(changeQty({ id: i.id, by: -1 }))}>−</button>
            <span>{i.qty}</span>
            <button aria-label="Increase quantity" onClick={() => dispatch(changeQty({ id: i.id, by: 1 }))}>+</button>
            <button className="ghost" onClick={() => dispatch(removeItem(i.id))}>Remove</button>
          </div>
        </div>
      ))}
      <h2>Total ({count} items): ${total.toFixed(2)}</h2>
    </>
  )
}
