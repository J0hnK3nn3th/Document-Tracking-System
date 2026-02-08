import React, { useEffect, useState } from 'react'
import Dashboard from './templates/dashboard.jsx'
import Incoming from './templates/incoming.jsx'
import Outgoing from './templates/outgoing.jsx'
import Maintenance from './templates/maintenance.jsx'
import Report from './templates/report.jsx'
import UserManagement from './templates/usermanagement.jsx'
import Login from './templates/login.jsx'

export default function App() {
  const [route, setRoute] = useState(window.location.hash || '#/login')
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/login')
    if (!window.location.hash) window.location.hash = '#/login'
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  if (route === '#/login') return <Login />
  if (route === '#/incoming') return <Incoming />
  if (route === '#/outgoing') return <Outgoing />
  if (route === '#/maintenance') return <Maintenance />
  if (route === '#/reports') return <Report />
  if (route === '#/users') return <UserManagement />
  return <Dashboard />
}
