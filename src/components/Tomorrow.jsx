import React from 'react'
import useInView from '../hooks/useInView'
import styles from './Split.module.css'

export default function Tomorrow() {
  const [ref, visible] = useInView()
  return (
    <section
      id="services"
      ref={ref}
      className={`${styles.split} ${visible ? styles.visible : ''}`}
    >
      <div className={styles.text}>
        <h2>Tomorrow should<br />be better than today</h2>
        <p>
          We are a team of strategists, designers, communicators, researchers.
          Together we believe that progress only happens when you let us play
          the big bets.
        </p>
        <a href="#contact" className={styles.more}>Read more ——</a>
      </div>
      <div className={styles.visual}>
        <div className={styles.circle}>
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80"
            alt="Team collaborating"
          />
        </div>
        <div className={`${styles.tri} ${styles.triPink}`} />
        <div className={`${styles.tri} ${styles.triRed}`} />
      </div>
    </section>
  )
}
