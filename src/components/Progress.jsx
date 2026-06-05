import React from 'react'
import useInView from '../hooks/useInView'
import styles from './Split.module.css'

export default function Progress() {
  const [ref, visible] = useInView()
  return (
    <section
      ref={ref}
      className={`${styles.split} ${styles.reverse} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.visual}>
        <div className={styles.circle}>
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
            alt="Team working"
          />
        </div>
        <div className={`${styles.tri} ${styles.triRed} ${styles.triSm}`} />
      </div>
      <div className={styles.text}>
        <h2>See how we can<br />help you progress</h2>
        <p>
          We will a team of fearless insights and action that shows the real
          metrics to accelerate their progress in areas such as brand, design,
          digital, comms and social research.
        </p>
        <a href="#contact" className={styles.more}>Read more ——</a>
      </div>
    </section>
  )
}
