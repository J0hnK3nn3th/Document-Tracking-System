import React from 'react'
import './report.css'
import './dashboard.css'
import Header from './header.jsx'
import Sidebar from './sidebar.jsx'

export default function Report() {
  return (
    <div className="dms">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="content" style={{ marginTop: 16, marginLeft: 16, marginRight: 16 }}>
          <div className="breadcrumb">
            <span>Reports</span>
          </div>
          <div className="reports">
            <div className="filters card">
              <div className="row">
                <label className="label">Date range</label>
                <div className="grid2">
                  <input type="date" className="input" />
                  <input type="date" className="input" />
                </div>
              </div>
              <div className="row">
                <label className="label">Status</label>
                <select className="input">
                  <option>All</option>
                  <option>Pending</option>
                  <option>Received</option>
                  <option>Ended</option>
                </select>
              </div>
              <div className="actions">
                <button className="btn">Apply</button>
                <button className="btn outline">Reset</button>
                <button className="btn amber">Export CSV</button>
              </div>
            </div>
            <div className="table-wrap card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Ref No.</th>
                    <th>Subject</th>
                    <th>Direction</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>INC-0004</td>
                    <td>Budget proposal FY</td>
                    <td>Incoming</td>
                    <td><span className="pill amber">Pending</span></td>
                    <td>2026-02-07</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>OUT-0002</td>
                    <td>Vendor contract</td>
                    <td>Outgoing</td>
                    <td><span className="pill green">Sent</span></td>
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
                    <td>Maintenance</td>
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
