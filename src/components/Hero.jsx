import React from 'react'
import styles from './Hero.module.css'

const AVATARS = [
  { src: 'https://randomuser.me/api/portraits/men/32.jpg',   pos: { top: '8%',  left: '5%'   } },
  { src: 'https://randomuser.me/api/portraits/women/44.jpg', pos: { top: '2%',  left: '37%'  } },
  { src: 'https://randomuser.me/api/portraits/men/12.jpg',   pos: { top: '5%',  right: '8%'  } },
  { src: 'https://randomuser.me/api/portraits/women/65.jpg', pos: { top: '50%', left: '0%'   } },
  { src: 'https://randomuser.me/api/portraits/men/75.jpg',   pos: { top: '50%', left: '29%'  } },
  { src: 'https://randomuser.me/api/portraits/women/28.jpg', pos: { top: '50%', right: '10%' } },
]

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.blobPink} />
      <div className={styles.blobPurple} />

      <div className={styles.inner}>
        <div className={styles.text}>
          <h1 className={styles.heading}>
            The <em>thinkers</em> and doers were{' '}
            <mark>changing</mark> the{' '}
            <span className={styles.underline}>status</span> Quo with
          </h1>
          <p className={styles.sub}>
            We are a team of strategists, designers, communicators, researchers.
            Together we believe that progress only happens when you let us play
            the big bets.
          </p>
        </div>

        <div className={styles.faces}>
          {AVATARS.map((a, i) => (
            <div
              key={i}
              className={styles.avatar}
              style={{ ...a.pos, animationDelay: `${0.4 + i * 0.1}s` }}
            >
              <img src={a.src} alt="" loading="lazy" />
            </div>
          ))}
          <svg className={styles.squiggle} viewBox="0 0 200 60" fill="none">
            <path
              d="M5 30 C45 5, 85 55, 125 30 S175 5, 200 30"
              stroke="#e05c7a"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <div className={styles.drop} />
        </div>
      </div>
    </section>
  )
}
