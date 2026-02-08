import React, { useState, useRef, useEffect } from 'react'
import './header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const userRef = useRef(null)
  useEffect(() => {
    const onDocClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])
  return (
    <header className="topbar">
      <div className="brand">Document Tracking System</div>
      <div className="center-brand">Central Philippines State University - San Carlos Campus</div>
      <div className="spacer" />
      <div className="top-actions">
        <span className="bell"><i className="fa-regular fa-bell"></i><span className="notif">4</span></span>
        <div className="user" ref={userRef}>
          <div className="avatar" onClick={() => setOpen(v => !v)}>
            Jervey Mae Bayking
            <span className="caret"><i className="fa-solid fa-chevron-down"></i></span>
          </div>
          <div className={`dropdown ${open ? 'open' : ''}`}>
            <a className="dropdown-item">Settings</a>
            <a className="dropdown-item">System Configuration</a>
            <a className="dropdown-item">Account</a>
            <a className="dropdown-item logout" onClick={() => { setOpen(false); window.location.hash = '#/login' }}>Logout</a>
          </div>
        </div>
      </div>
    </header>
  )
}
