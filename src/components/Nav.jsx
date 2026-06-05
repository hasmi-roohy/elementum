import React, { useState, useEffect } from 'react'
import styles from './Nav.module.css'

const LINKS = ['Services', 'Team', 'Process', 'Contact', 'FAQ']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.logo}>Elementum</div>

      <ul className={`${styles.links} ${open ? styles.open : ''}`}>
        {LINKS.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
              {l}
            </a>
          </li>
        ))}
      </ul>

      <button
        className={styles.burger}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span className={open ? styles.spanOpen1 : ''} />
        <span className={open ? styles.spanOpen2 : ''} />
        <span className={open ? styles.spanOpen3 : ''} />
      </button>
    </nav>
  )
}
