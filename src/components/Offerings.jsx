import React from 'react'
import useInView from '../hooks/useInView'
import styles from './Offerings.module.css'

const ITEMS = [
  { left: 'Office of multiple interest context',        right: 'Collaborative & partnership' },
  { left: 'The longer UX Alt force digital experiment', right: 'We talk about our weight' },
  { left: 'Data-focus content snow, digital',           right: 'Piloting digital confidence' },
]

export default function Offerings() {
  const [ref, visible] = useInView()
  return (
    <section id="process" ref={ref} className={`${styles.wrap} ${visible ? styles.visible : ''}`}>
      <div className={styles.head}>
        <h2>
          What we can<br />
          <em>offer</em> you!
        </h2>
        <svg className={styles.wave} viewBox="0 0 240 28" fill="none">
          <path
            d="M0 14 C40 2, 80 26, 120 14 S190 2, 240 14"
            stroke="#e05c7a"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className={styles.rows}>
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className={styles.row}
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <span className={styles.left}>{item.left}</span>
            <span className={styles.right}>{item.right}</span>
            <span className={styles.dash}>——</span>
          </div>
        ))}
      </div>
    </section>
  )
}
