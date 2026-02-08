import React from 'react'
import './outgoing.css'
import './dashboard.css'
import Header from './header.jsx'
import Sidebar from './sidebar.jsx'

export default function Outgoing() {
  return (
    <div className="dms">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="content" style={{ marginTop: 16, marginLeft: 16, marginRight: 16 }}>
          <div className="breadcrumb">
            <span>Outgoing</span>
          </div>
          <div className="outgoing">
            <div className="searchbar">
              <div className="search-input">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Search outgoing documents" />
              </div>
              <button className="btn">New Filter</button>
            </div>
            <div className="table-wrap card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Ref No.</th>
                    <th>Subject</th>
                    <th>To</th>
                    <th>Status</th>
                    <th>Sent</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>OUT-0003</td>
                    <td>Notice of meeting</td>
                    <td>HR</td>
                    <td><span className="pill amber">Pending</span></td>
                    <td>2026-02-08</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>OUT-0002</td>
                    <td>Vendor contract</td>
                    <td>Procurement</td>
                    <td><span className="pill green">Sent</span></td>
                    <td>2026-02-06</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>OUT-0001</td>
                    <td>System maintenance memo</td>
                    <td>All Departments</td>
                    <td><span className="pill red">Ended</span></td>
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
