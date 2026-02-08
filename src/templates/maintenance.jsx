import React from 'react'
import './maintenance.css'
import './dashboard.css'
import Header from './header.jsx'
import Sidebar from './sidebar.jsx'

export default function Maintenance() {
  return (
    <div className="dms">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="content" style={{ marginTop: 16, marginLeft: 16, marginRight: 16 }}>
          <div className="breadcrumb">
            <span>Maintenance</span>
          </div>
          <div className="maintenance">
            <div className="cards">
              <div className="card blue">
                <div className="card-number">2</div>
                <div className="card-label">Scheduled Tasks</div>
              </div>
              <div className="card amber">
                <div className="card-number">1</div>
                <div className="card-label">Pending Actions</div>
              </div>
              <div className="card green">
                <div className="card-number">3</div>
                <div className="card-label">Completed</div>
              </div>
              <div className="card red">
                <div className="card-number">0</div>
                <div className="card-label">Issues</div>
              </div>
            </div>
            <div className="searchbar">
              <div className="search-input">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Search maintenance tasks" />
              </div>
              <button className="btn">New Task</button>
            </div>
            <div className="table-wrap card">
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Task</th>
                    <th>Owner</th>
                    <th>Status</th>
                    <th>Due</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>M-0003</td>
                    <td>Database backup</td>
                    <td>IT</td>
                    <td><span className="pill amber">Pending</span></td>
                    <td>2026-02-10</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>M-0002</td>
                    <td>Server patching</td>
                    <td>Ops</td>
                    <td><span className="pill green">Completed</span></td>
                    <td>2026-02-06</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>M-0001</td>
                    <td>Printer maintenance</td>
                    <td>Facilities</td>
                    <td><span className="pill red">Issue</span></td>
                    <td>2026-02-03</td>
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
