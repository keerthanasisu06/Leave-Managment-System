const API = '/api';

export const getEmployees = () =>
    fetch(`${API}/employees`).then(r => r.json());

export const getLeaves = () =>
    fetch(`${API}/leaves`).then(r => r.json());

export const createLeave = (leave) =>
    fetch(`${API}/leaves`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leave),
    }).then(r => r.json());

export const updateLeave = (id, leave) =>
    fetch(`${API}/leaves/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leave),
    });

export const deleteLeave = (id) =>
    fetch(`${API}/leaves/${id}`, { method: 'DELETE' });
