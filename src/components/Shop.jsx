import { categories } from '../data/products'
import ProductCard from './ProductCard'
import './Shop.css'

const filters = ['All', ...categories.map((category) => category.name)]

export default function Shop({
  products,
  activeCategory,
  cart,
  onCategoryChange,
  onAddToCart,
}) {
  const visibleProducts =
    activeCategory === 'All'
      ? products
      : products.filter((product) => product.category === activeCategory)

  const pieceLabel = visibleProducts.length === 1 ? 'piece' : 'pieces'

  return (
    <section className="section shop" id="shop">
      <div className="wrap">
        <div className="section-head shop-head">
          <div>
            <p className="section-kicker">The collection</p>
            <h2 className="section-title">Studio originals.</h2>
          </div>
          <p className="section-intro">
            Sample pieces from the worktable. Prices are in rupees, and every
            picture is its own little painting.
          </p>
        </div>

        <div className="shop-tools">
          <div className="filters" role="group" aria-label="Filter by category">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={filter === activeCategory ? 'chip is-active' : 'chip'}
                aria-pressed={filter === activeCategory}
                onClick={() => onCategoryChange(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="shop-count">
            {visibleProducts.length} {pieceLabel}
          </p>
        </div>

        {visibleProducts.length === 0 ? (
          <p className="shop-empty">Nothing on this shelf yet.</p>
        ) : (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantityInCart={
                  cart.find((item) => item.productId === product.id)?.quantity ?? 0
                }
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
