import React from 'react'
import './incoming.css'
import './dashboard.css'
import Header from './header.jsx'
import Sidebar from './sidebar.jsx'

export default function Incoming() {
  return (
    <div className="dms">
      <Header />
      <div className="layout">
        <Sidebar />
        <main className="content" style={{ marginTop: 16, marginLeft: 16, marginRight: 16 }}>
          <div className="breadcrumb">
            <span>Incoming</span>
          </div>
          <div className="incoming">
            <div className="searchbar">
              <div className="search-input">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" placeholder="Search incoming documents" />
              </div>
              <button className="btn">New Filter</button>
            </div>
            <div className="table-wrap card">
              <table className="table">
                <thead>
                  <tr>
                    <th>Ref No.</th>
                    <th>Subject</th>
                    <th>From</th>
                    <th>Status</th>
                    <th>Received</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>INC-0004</td>
                    <td>Budget proposal FY</td>
                    <td>Finance</td>
                    <td><span className="pill amber">Pending</span></td>
                    <td>2026-02-07</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>INC-0003</td>
                    <td>Project update</td>
                    <td>IT</td>
                    <td><span className="pill green">Received</span></td>
                    <td>2026-02-04</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>INC-0002</td>
                    <td>Maintenance schedule</td>
                    <td>Facilities</td>
                    <td><span className="pill amber">Pending</span></td>
                    <td>2026-02-01</td>
                    <td className="actions-cell">
                      <button className="btn small gray" aria-label="View"><i className="fa-regular fa-eye"></i></button>
                      <button className="btn small amber" aria-label="Edit"><i className="fa-solid fa-pen"></i></button>
                      <button className="btn small red" aria-label="Delete"><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                  <tr>
                    <td>INC-0001</td>
                    <td>Policy memo</td>
                    <td>Admin</td>
                    <td><span className="pill red">Ended</span></td>
                    <td>2026-01-29</td>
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
