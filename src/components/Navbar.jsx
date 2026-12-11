import { useState } from 'react'
import './Navbar.css'

export default function Navbar({ cartCount, onOpenCart }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  const itemLabel = cartCount === 1 ? 'item' : 'items'

  return (
    <header className="navbar">
      <a className="skip-link" href="#shop">
        Skip to the collection
      </a>
      <div className="wrap navbar-inner">
        <a className="logo" href="#home" onClick={closeMenu}>
          <span className="logo-mark" aria-hidden="true">
            M
          </span>
          <span>Mastaanie Studio</span>
        </a>

        <button
          type="button"
          className={isMenuOpen ? 'nav-toggle is-open' : 'nav-toggle'}
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className="nav-toggle-bars" aria-hidden="true" />
        </button>

        <nav
          id="site-menu"
          aria-label="Primary"
          className={isMenuOpen ? 'is-open' : undefined}
        >
          <ul className="nav-links">
            <li>
              <a href="#home" onClick={closeMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="#shop" onClick={closeMenu}>
                Shop
              </a>
            </li>
            <li>
              <a href="#story" onClick={closeMenu}>
                Our Story
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="cart-button"
          onClick={onOpenCart}
          aria-label={`Shopping cart, ${cartCount} ${itemLabel}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="9" cy="20" r="1.4" fill="currentColor" />
            <circle cx="17" cy="20" r="1.4" fill="currentColor" />
            <path
              d="M3 4h2l2.2 11h11.3l2-7H7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <span className="cart-count" aria-hidden="true">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  )
}
