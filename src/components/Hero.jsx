import ProductVisual from './ProductVisual'
import './Hero.css'

const ribbonText =
  'Hand-painted  ·  Small batches  ·  Made with heart  ·  One of a kind  ·  Studio originals  ·  '

export default function Hero() {
  return (
    <>
      <section className="hero section" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="section-kicker">Independent artist studio</p>
            <h1>
              Made by hand.
              <span>Made with heart.</span>
            </h1>
            <p>
              A small studio of painted clothes, objects, and one-off commissions.
              Every piece is made slowly, so the thing you take home exists only once.
            </p>
            <a className="button button-primary" href="#shop">
              Explore the collection
            </a>
          </div>

          <div className="hero-stage" aria-hidden="true">
            <div className="orb orb-coral" />
            <div className="orb orb-butter" />
            <div className="orb orb-lavender" />
            <div className="float-card card-back">
              <div className="float-visual">
                <ProductVisual art="print" />
              </div>
              <p>Art &amp; Decor</p>
              <strong>Moon Over The Studio</strong>
            </div>
            <div className="float-card card-front">
              <div className="float-visual">
                <ProductVisual art="shirt" />
              </div>
              <p>Hand-painted Clothing</p>
              <strong>Coral Brushstroke Shirt</strong>
            </div>
            <p className="stamp">
              Painted
              <br />
              once
            </p>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          <p>{ribbonText.repeat(4)}</p>
          <p>{ribbonText.repeat(4)}</p>
        </div>
      </div>
    </>
  )
}
