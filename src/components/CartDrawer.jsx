import { useEffect, useRef } from 'react'
import { formatPrice } from '../utils/formatPrice'
import ProductVisual from './ProductVisual'
import './CartDrawer.css'

export default function CartDrawer({
  isOpen,
  lines,
  onClose,
  onChangeQuantity,
  onRemove,
}) {
  const closeButtonRef = useRef(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        onCloseRef.current()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  const itemCount = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotal = lines.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  )

  return (
    <div className="cart-root">
      <div className="cart-overlay" onClick={onClose} />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="cart-header">
          <div>
            <h2 id="cart-title">Your basket</h2>
            <p>
              {itemCount} {itemCount === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="cart-close"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Your basket is waiting for something handmade.</p>
            <a className="button button-primary" href="#shop" onClick={onClose}>
              Browse the collection
            </a>
          </div>
        ) : (
          <ul className="cart-items">
            {lines.map((line) => (
              <li key={line.productId} className="cart-line">
                <div className="cart-thumb">
                  <ProductVisual art={line.product.art} />
                </div>
                <div className="cart-details">
                  <div className="cart-line-top">
                    <h3>{line.product.name}</h3>
                    <p>{formatPrice(line.product.price * line.quantity)}</p>
                  </div>
                  {line.quantity > 1 && (
                    <p className="unit-price">{formatPrice(line.product.price)} each</p>
                  )}
                  <div className="cart-actions">
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => onChangeQuantity(line.productId, line.quantity - 1)}
                        disabled={line.quantity <= 1}
                        aria-label={`Decrease quantity of ${line.product.name}`}
                      >
                        −
                      </button>
                      <span>{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => onChangeQuantity(line.productId, line.quantity + 1)}
                        aria-label={`Increase quantity of ${line.product.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="remove-button"
                      onClick={() => onRemove(line.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-footer">
          <div className="subtotal">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <p>Checkout and payment are not part of this practice shop yet.</p>
        </div>
      </aside>
    </div>
  )
}
