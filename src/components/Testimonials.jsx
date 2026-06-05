import React from 'react'
import useInView from '../hooks/useInView'
import styles from './Testimonials.module.css'

const LEFT  = ['women/12', 'men/22', 'women/34']
const RIGHT = ['men/56', 'women/78']

export default function Testimonials() {
  const [ref, visible] = useInView()
  return (
    <section ref={ref} className={`${styles.wrap} ${visible ? styles.visible : ''}`}>
      <h2>
        What our customer<br />
        <em>says About Us</em>
      </h2>

      <div className={styles.row}>
        <div className={styles.side}>
          {LEFT.map(s => (
            <img
              key={s}
              src={`https://randomuser.me/api/portraits/${s}.jpg`}
              alt=""
              className={styles.av}
            />
          ))}
        </div>

        <div className={styles.card}>
          <span className={styles.qOpen}>"</span>
          <p>
            Elementum delivered the site with inline timelines as they requested.
            In the end, the client found a 90% increase in traffic within days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn't used, which have also proved
            to be easy to use and reliable.
          </p>
          <div className={styles.author}>
            <img
              src="https://randomuser.me/api/portraits/men/45.jpg"
              alt=""
            />
            <div>
              <strong>Carlos Mendez</strong>
              <small>CEO, TechCorp</small>
            </div>
          </div>
          <span className={styles.qClose}>"</span>
        </div>

        <div className={styles.side}>
          {RIGHT.map(s => (
            <img
              key={s}
              src={`https://randomuser.me/api/portraits/${s}.jpg`}
              alt=""
              className={styles.av}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
