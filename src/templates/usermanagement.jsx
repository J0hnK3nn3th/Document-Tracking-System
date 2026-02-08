import React from 'react'
import './usermanagement.css'
import './dashboard.css'
import Header from './header.jsx'
import Sidebar from './sidebar.jsx'

export default function UserManagement() {
  return (
    <div className="dms">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="content" style={{ marginTop: 16, marginLeft: 16, marginRight: 16 }}>
          <div className="breadcrumb">
            <span>User Management</span>
          </div>
          <div className="users">
            <div className="searchbar">
              <div className="search-input">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Search users by name, email, or role" />
              </div>
              <button className="btn">New User</button>
            </div>
            <div className="table-wrap card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Jervey Mae Bayking</td>
                    <td>jervey@example.com</td>
                    <td>Admin</td>
                    <td><span className="pill green">Active</span></td>
                    <td>2025-12-12</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>Alex Santos</td>
                    <td>alex.santos@example.com</td>
                    <td>User</td>
                    <td><span className="pill amber">Pending</span></td>
                    <td>2026-02-05</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>Pat Reyes</td>
                    <td>pat.reyes@example.com</td>
                    <td>Moderator</td>
                    <td><span className="pill red">Disabled</span></td>
                    <td>2026-01-28</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
