import React from 'react'
import './Header.css'

function Header({ onMenuClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <button className="menu-btn" onClick={onMenuClick} aria-label="Menu">
            ☰
          </button>
          <div className="logo">
            <span style={{ fontSize: '1.5rem', color: '#0284c7' }}>🧠</span>
            <h1>CodeSensei</h1>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

