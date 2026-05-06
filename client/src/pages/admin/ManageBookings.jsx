import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import toast from 'react-hot-toast';
import './Admin.css';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = () => { setLoading(true); API.get('/bookings').then(r => setBookings(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(() => { fetch(); }, []);

  const updateStatus = async (id, status) => {
    try { await API.put(`/bookings/${id}/status`, { status }); toast.success('Status updated'); fetch(); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this booking?')) return;
    try { await API.delete(`/bookings/${id}`); toast.success('Deleted'); fetch(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div className="page container fade-in">
      <h1 className="page-title">Manage Bookings</h1>
      <div className="admin-nav">
        <Link to="/admin" className="btn btn-secondary btn-sm">Dashboard</Link>
        <Link to="/admin/turfs" className="btn btn-secondary btn-sm">Manage Turfs</Link>
        <Link to="/admin/bookings" className="btn btn-primary btn-sm">Manage Bookings</Link>
        <Link to="/admin/users" className="btn btn-secondary btn-sm">Manage Users</Link>
      </div>
      {loading ? <div className="spinner"></div> : !bookings.length ? <div className="empty-state"><p>No bookings.</p></div> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>User</th><th>Turf</th><th>Date</th><th>Slot</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b._id}>
                  <td>{b.user?.name || '-'}<br/><small style={{color:'var(--text3)'}}>{b.user?.email}</small></td>
                  <td>{b.turf?.name || '-'}</td>
                  <td>{new Date(b.date).toLocaleDateString()}</td>
                  <td>{b.slot}</td>
                  <td>₹{b.totalAmount}</td>
                  <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                  <td style={{display:'flex',gap:'.5rem',flexWrap:'wrap'}}>
                    {b.status === 'confirmed' && <button className="btn btn-sm btn-secondary" onClick={() => updateStatus(b._id,'completed')}>Complete</button>}
                    {b.status === 'confirmed' && <button className="btn btn-sm btn-danger" onClick={() => updateStatus(b._id,'cancelled')}>Cancel</button>}
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(b._id)}>Delete</button>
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

export default ManageBookings;
