import { categories } from '../data/products'
import './Categories.css'

export default function Categories({ activeCategory, onSelect }) {
  return (
    <section className="section categories" id="categories">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="section-kicker">Find your shelf</p>
            <h2 className="section-title">Four ways to wander in.</h2>
          </div>
          <p className="section-intro">
            Clothes with brush marks, objects for the wall, small things to carry,
            and pieces made only for you.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => {
            const isActive = activeCategory === category.name

            return (
              <button
                key={category.id}
                type="button"
                className={
                  isActive
                    ? `category-card tone-${category.tone} is-active`
                    : `category-card tone-${category.tone}`
                }
                aria-pressed={isActive}
                onClick={() => onSelect(category.name)}
              >
                <span className="category-index">0{index + 1}</span>
                <h3>{category.name}</h3>
                <p>{category.blurb}</p>
                <span className="category-go">Shop this</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
