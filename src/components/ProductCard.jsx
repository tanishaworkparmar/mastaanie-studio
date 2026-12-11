import { useState } from 'react'
import { formatPrice } from '../utils/formatPrice'
import ProductVisual from './ProductVisual'
import './ProductCard.css'

export default function ProductCard({ product, quantityInCart, onAddToCart }) {
  const [justAdded, setJustAdded] = useState(false)

  function handleAdd() {
    onAddToCart(product.id)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 900)
  }

  return (
    <article className="product-card">
      <div className="product-art">
        <ProductVisual art={product.art} />
      </div>
      <div className="product-meta">
        <p>{product.category}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
      </div>
      <h3>{product.name}</h3>
      <p className="product-description">{product.description}</p>
      {quantityInCart > 0 && (
        <p className="in-basket">
          {quantityInCart} in basket
        </p>
      )}
      <button type="button" className="button button-ink" onClick={handleAdd}>
        {justAdded ? 'Added' : 'Add to cart'}
      </button>
    </article>
  )
}
