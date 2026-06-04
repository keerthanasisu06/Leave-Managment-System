import { useState, useEffect } from 'react'
import './App.css'

const API = '/api/leave'

function App() {
  const [leaves, setLeaves] = useState([])
  const [form, setForm] = useState({ employeeName: '', leaveType: 'Sick', startDate: '', endDate: '', reason: '' })

  useEffect(() => { fetchLeaves() }, [])

  const fetchLeaves = async () => {
    const res = await fetch(API)
    setLeaves(await res.json())
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    setForm({ employeeName: '', leaveType: 'Sick', startDate: '', endDate: '', reason: '' })
    fetchLeaves()
  }

  const updateStatus = async (id, status) => {
    await fetch(`${API}/${id}/status`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(status) })
    fetchLeaves()
  }

  const deleteLeave = async (id) => {
    if (!confirm('Delete this leave request?')) return
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    fetchLeaves()
  }

  return (
    <div className="container">
      <h1>Leave Management</h1>
      <div className="form-card">
        <h2>New Leave Request</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Employee Name</label>
              <input name="employeeName" value={form.employeeName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Leave Type</label>
              <select name="leaveType" value={form.leaveType} onChange={handleChange}>
                <option>Sick</option>
                <option>Casual</option>
                <option>Annual</option>
                <option>Personal</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Reason</label>
            <textarea name="reason" value={form.reason} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Submit</button>
        </form>
      </div>
      <div className="table-card">
        <h2 style={{ marginBottom: '1rem' }}>Leave Requests</h2>
        {leaves.length === 0 ? (
          <p className="empty">No leave requests yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Type</th>
                <th>Start</th>
                <th>End</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((l) => (
                <tr key={l.id}>
                  <td>{l.employeeName}</td>
                  <td>{l.leaveType}</td>
                  <td>{new Date(l.startDate).toLocaleDateString()}</td>
                  <td>{new Date(l.endDate).toLocaleDateString()}</td>
                  <td>{l.reason}</td>
                  <td className={`status-${l.status.toLowerCase()}`}>{l.status}</td>
                  <td className="actions">
                    {l.status === 'Pending' && (
                      <>
                        <button className="btn btn-success btn-sm" onClick={() => updateStatus(l.id, 'Approved')}>Approve</button>
                        <button className="btn btn-danger btn-sm" onClick={() => updateStatus(l.id, 'Rejected')}>Reject</button>
                      </>
                    )}
                    <button className="btn btn-warning btn-sm" onClick={() => deleteLeave(l.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default App
