import './Story.css'

export default function Story() {
  return (
    <section className="section story" id="story">
      <div className="wrap story-layout">
        <blockquote className="story-quote">
          <p>If it can be made by hand, it should feel like a hand made it.</p>
        </blockquote>
        <div className="story-copy">
          <p className="section-kicker">Our story</p>
          <h2 className="section-title">A studio for people who like their things to have a pulse.</h2>
          <p>
            Mastaanie Studio began at a kitchen table with a pot of cobalt paint
            and a stubborn belief that clothes, walls, and everyday objects deserve
            a little more soul.
          </p>
          <p>
            Every piece is made slowly, in small batches. No two brushstrokes land
            the same way. That is the point. This is a place for handmade art,
            creativity, and the pleasure of living with something that could only
            come from one person, on one afternoon.
          </p>
          <ul className="story-facts">
            <li>
              <strong>Small batches</strong>
              <span>A few pieces at a time, never a factory run.</span>
            </li>
            <li>
              <strong>No twins</strong>
              <span>The next one will be close, and still different.</span>
            </li>
            <li>
              <strong>Made to be used</strong>
              <span>Wear it, hang it, carry it. Colour belongs in the day.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
