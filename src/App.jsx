import { useState } from 'react'
import { products } from './data/products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Shop from './components/Shop'
import Story from './components/Story'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

// The basket only remembers an id and a quantity.
// Names, prices, and pictures stay in data/products.js.
export default function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  const cartLines = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((line) => line.product)

  function addToCart(productId) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId)

      if (!existing) {
        return [...current, { productId, quantity: 1 }]
      }

      return current.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    })
  }

  function changeQuantity(productId, quantity) {
    setCart((current) =>
      current.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item,
      ),
    )
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.productId !== productId))
  }

  function chooseCategory(category) {
    setActiveCategory(category)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <Categories activeCategory={activeCategory} onSelect={chooseCategory} />
        <Shop
          products={products}
          activeCategory={activeCategory}
          cart={cart}
          onCategoryChange={setActiveCategory}
          onAddToCart={addToCart}
        />
        <Story />
      </main>
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        lines={cartLines}
        onClose={() => setIsCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onRemove={removeFromCart}
      />
    </>
  )
}
