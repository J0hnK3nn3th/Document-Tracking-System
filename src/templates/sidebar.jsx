import React, { useEffect, useState } from 'react'
import './sidebar.css'
import Modal from './modal.jsx'

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const [route, setRoute] = useState(window.location.hash || '#/dashboard')
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/dashboard')
    if (!window.location.hash) window.location.hash = '#/dashboard'
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const isActive = (href) => route === href
  return (
    <aside className="sidebar">
      <div className="compose-wrap">
        <button className="compose" onClick={() => setOpen(true)}><i className="fa-regular fa-pen-to-square"></i> Compose</button>
      </div>
      <nav className="nav">
        <a className={`nav-item ${isActive('#/dashboard') ? 'active' : ''}`} href="#/dashboard"><i className="fa-solid fa-gauge-high"></i> DASHBOARD</a>
        <a className={`nav-item ${isActive('#/incoming') ? 'active' : ''}`} href="#/incoming"><i className="fa-solid fa-inbox"></i> INCOMING</a>
        <a className={`nav-item ${isActive('#/outgoing') ? 'active' : ''}`} href="#/outgoing"><i className="fa-solid fa-paper-plane"></i> OUTGOING</a>
        <a className={`nav-item ${isActive('#/maintenance') ? 'active' : ''}`} href="#/maintenance"><i className="fa-solid fa-screwdriver-wrench"></i> MAINTENANCE</a>
        <a className={`nav-item ${isActive('#/reports') ? 'active' : ''}`} href="#/reports"><i className="fa-regular fa-file-lines"></i> REPORTS</a>
        <a className={`nav-item ${isActive('#/users') ? 'active' : ''}`} href="#/users"><i className="fa-solid fa-users"></i> USER MANAGEMENT</a>
        
      </nav>
      {open && (
        <Modal title="Compose Document" onClose={() => setOpen(false)}>
          <div style={{ display: 'grid', gap: 12 }}>
            <input type="text" placeholder="Subject" style={{ padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 8 }} />
            <textarea placeholder="Message" rows={6} style={{ padding: '10px 12px', border: '1px solid var(--border)', borderRadius: 8 }} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button onClick={() => setOpen(false)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)', background: '#fff', color: 'var(--text)' }}>Cancel</button>
              <button style={{ padding: '10px 12px', borderRadius: 8, border: 0, background: '#10b981', color: '#fff' }}>Send</button>
            </div>
          </div>
        </Modal>
      )}
    </aside>
  )
}
