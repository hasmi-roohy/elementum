import React from 'react'
import styles from './Footer.module.css'

const COLS = [
  { title: 'Company',          links: ['Home', 'Services', 'About', 'Blog'] },
  { title: 'Terms & Policies', links: ['Privacy Policy', 'Terms of Service', 'Cookies', 'Accessibility'] },
  { title: 'Follow Us',        links: ['Instagram', 'LinkedIn', 'Twitter'] },
  { title: 'Contact',          links: ['1806 Floss Ave LPK', '123 Step 6, 60000', '123-456-8909', 'hello@elementum.co'] },
]

export default function Footer() {
  return (
    <footer className={styles.footer} id="faq">
      <div className={styles.grid}>
        {COLS.map(col => (
          <div key={col.title} className={styles.col}>
            <strong>{col.title}</strong>
            <ul>
              {col.links.map(l => (
                <li key={l}><a href="#!">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.bar}>
        © 2024 Elementum. All rights reserved.
      </div>
    </footer>
  )
}
