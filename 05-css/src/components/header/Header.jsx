import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  return (
    <div className={styles.header}>
        <h3 className={styles.logo}>Umang Srivastava</h3>
        <button className={styles.btn}>Login</button>      
    </div>
  )
}

export default Header

// Humlog 'styles' ko pass kar rahe hai 'className' mei and phir usko use kar rahe hai css file mei.