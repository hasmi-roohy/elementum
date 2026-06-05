import React, { useState } from 'react'
import useInView from '../hooks/useInView'
import styles from './Newsletter.module.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [ref, visible] = useInView()

  return (
    <section id="contact" ref={ref} className={`${styles.wrap} ${visible ? styles.visible : ''}`}>
      <div className={styles.drop} />
      <h2>Subscribe to<br />our newsletter</h2>
      <p>To help you stay updated and never miss important information.</p>

      {sent ? (
        <p className={styles.thanks}>🎉 You're subscribed! Thank you.</p>
      ) : (
        <div className={styles.form}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && email && setSent(true)}
          />
          <button onClick={() => email && setSent(true)}>Subscribe Now</button>
        </div>
      )}
    </section>
  )
}
