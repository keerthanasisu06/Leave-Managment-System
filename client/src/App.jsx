import { useState, useEffect } from 'react';
import { getEmployees, getLeaves, createLeave, updateLeave, deleteLeave } from './api';
import './App.css';

function App() {
    const [employees, setEmployees] = useState([]);
    const [leaves, setLeaves] = useState([]);
    const [form, setForm] = useState({ employeeId: '', leaveType: 'Annual', startDate: '', endDate: '', reason: '' });

    useEffect(() => {
        getEmployees().then(setEmployees);
        loadLeaves();
    }, []);

    const loadLeaves = () => getLeaves().then(setLeaves);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createLeave({
            employeeId: Number(form.employeeId),
            leaveType: form.leaveType,
            startDate: form.startDate,
            endDate: form.endDate,
            reason: form.reason,
        });
        setForm({ employeeId: '', leaveType: 'Annual', startDate: '', endDate: '', reason: '' });
        loadLeaves();
    };

    const handleStatus = async (id, status) => {
        const leave = leaves.find(l => l.id === id);
        await updateLeave(id, { ...leave, status });
        loadLeaves();
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this leave?')) {
            await deleteLeave(id);
            loadLeaves();
        }
    };

    return (
        <div className="app">
            <header><h1>Leave Management</h1></header>

            <main>
                <section className="form-section">
                    <h2>Apply for Leave</h2>
                    <form onSubmit={handleSubmit}>
                        <select name="employeeId" value={form.employeeId} onChange={handleChange} required>
                            <option value="">Select Employee</option>
                            {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                        </select>
                        <select name="leaveType" value={form.leaveType} onChange={handleChange}>
                            <option>Annual</option>
                            <option>Sick</option>
                            <option>Casual</option>
                            <option>Maternity</option>
                            <option>Other</option>
                        </select>
                        <div className="date-group">
                            <input type="date" name="startDate" value={form.startDate} onChange={handleChange} required />
                            <span>to</span>
                            <input type="date" name="endDate" value={form.endDate} onChange={handleChange} required />
                        </div>
                        <textarea name="reason" placeholder="Reason" value={form.reason} onChange={handleChange} />
                        <button type="submit">Submit</button>
                    </form>
                </section>

                <section className="list-section">
                    <h2>Leave Records</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Employee</th>
                                <th>Type</th>
                                <th>Start</th>
                                <th>End</th>
                                <th>Status</th>
                                <th>Reason</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leaves.map(l => (
                                <tr key={l.id}>
                                    <td>{l.employee?.name}</td>
                                    <td>{l.leaveType}</td>
                                    <td>{l.startDate?.split('T')[0]}</td>
                                    <td>{l.endDate?.split('T')[0]}</td>
                                    <td><span className={`status ${l.status?.toLowerCase()}`}>{l.status}</span></td>
                                    <td>{l.reason}</td>
                                    <td className="actions">
                                        {l.status === 'Pending' && (
                                            <>
                                                <button className="btn-approve" onClick={() => handleStatus(l.id, 'Approved')}>Approve</button>
                                                <button className="btn-reject" onClick={() => handleStatus(l.id, 'Rejected')}>Reject</button>
                                            </>
                                        )}
                                        <button className="btn-delete" onClick={() => handleDelete(l.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {leaves.length === 0 && (
                                <tr><td colSpan="7" className="empty">No leave records found</td></tr>
                            )}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}

export default App;
