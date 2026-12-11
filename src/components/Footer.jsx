import { useState } from 'react'
import './Footer.css'

const year = new Date().getFullYear()

export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setJoined(true)
    setEmail('')
  }

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer-intro">
          <p className="section-kicker">Contact</p>
          <h2>Come say hello.</h2>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-name">Mastaanie Studio</p>
            <p>
              Handmade colour for clothes, walls, and the small things you carry.
              The studio is open by note, not by a shop bell.
            </p>
            <div className="footer-links">
              <a
                href="https://instagram.com/mastaanie.studio"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a href="mailto:hello@mastaanie.studio">hello@mastaanie.studio</a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="footer-label">Visit</p>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#shop">Shop</a>
              </li>
              <li>
                <a href="#story">Our Story</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <form className="newsletter" onSubmit={handleSubmit}>
            <p className="footer-label">Studio notes</p>
            <p>New drops, quiet restocks, and the occasional paint-stained story.</p>
            {joined ? (
              <p className="newsletter-thanks" role="status">
                You are on the list. We will write when there is something worth the ink.
              </p>
            ) : (
              <div className="newsletter-row">
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit" className="button button-primary">
                  Join
                </button>
              </div>
            )}
          </form>
        </div>

        <p className="footer-legal">
          © {year} Mastaanie Studio. Made by hand, imagined in colour.
        </p>
      </div>
    </footer>
  )
}
