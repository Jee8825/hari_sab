import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import toast from 'react-hot-toast';
import './Admin.css';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = () => { setLoading(true); API.get('/admin/users').then(r => setUsers(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(() => { fetch(); }, []);

  const toggleRole = async (u) => {
    const newRole = u.role === 'admin' ? 'user' : 'admin';
    if (!window.confirm(`Change ${u.name}'s role to ${newRole}?`)) return;
    try { await API.put(`/admin/users/${u._id}`, { role: newRole }); toast.success('Role updated'); fetch(); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try { await API.delete(`/admin/users/${id}`); toast.success('User deleted'); fetch(); }
    catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  return (
    <div className="page container fade-in">
      <h1 className="page-title">Manage Users</h1>
      <div className="admin-nav">
        <Link to="/admin" className="btn btn-secondary btn-sm">Dashboard</Link>
        <Link to="/admin/turfs" className="btn btn-secondary btn-sm">Manage Turfs</Link>
        <Link to="/admin/bookings" className="btn btn-secondary btn-sm">Manage Bookings</Link>
        <Link to="/admin/users" className="btn btn-primary btn-sm">Manage Users</Link>
      </div>
      {loading ? <div className="spinner"></div> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td>
                  <td><span className={`badge ${u.role === 'admin' ? 'badge-completed' : 'badge-confirmed'}`}>{u.role}</span></td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td style={{display:'flex',gap:'.5rem'}}>
                    <button className="btn btn-secondary btn-sm" onClick={() => toggleRole(u)}>{u.role === 'admin' ? 'Make User' : 'Make Admin'}</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
