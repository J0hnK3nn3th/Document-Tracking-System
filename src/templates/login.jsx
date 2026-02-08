import React from 'react'
import './login.css'
import './dashboard.css'

export default function Login() {
  return (
    <div className="dms login-page">
      <div className="login-wrap">
        <div className="login-card">
          <div className="login-brand">
            <div className="login-subtitle">Log In</div>
            <div className="login-title">Document Tracking System</div>
          </div>
          <div className="login-fields">
            <div className="field">
              <i className="fa-solid fa-user"></i>
              <input type="text" className="input" placeholder="Username or email" />
            </div>
            <div className="field">
              <i className="fa-solid fa-lock"></i>
              <input type="password" className="input" placeholder="Password" />
            </div>
            <div className="row">
              <label className="checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a className="link">Forgot password?</a>
            </div>
          </div>
          <div className="login-actions">
            <button className="btn primary" onClick={() => { window.location.hash = '#/dashboard' }}>Log In</button>
          </div>
        </div>
        <div className="login-footer">© {new Date().getFullYear()} CPSU San Carlos Campus</div>
      </div>
    </div>
  )
}
