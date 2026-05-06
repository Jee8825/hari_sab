import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import { FiUsers, FiCalendar, FiDollarSign, FiGrid } from 'react-icons/fi';
import './Admin.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/stats').then(r => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner"></div>;

  return (
    <div className="page container fade-in">
      <h1 className="page-title">Admin Dashboard</h1>
      <div className="admin-nav">
        <Link to="/admin" className="btn btn-primary btn-sm">Dashboard</Link>
        <Link to="/admin/turfs" className="btn btn-secondary btn-sm">Manage Turfs</Link>
        <Link to="/admin/bookings" className="btn btn-secondary btn-sm">Manage Bookings</Link>
        <Link to="/admin/users" className="btn btn-secondary btn-sm">Manage Users</Link>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><FiGrid className="stat-icon" /><div className="stat-value">{stats?.totalTurfs || 0}</div><div className="stat-label">Total Turfs</div></div>
        <div className="stat-card"><FiCalendar className="stat-icon" /><div className="stat-value">{stats?.totalBookings || 0}</div><div className="stat-label">Total Bookings</div></div>
        <div className="stat-card"><FiUsers className="stat-icon" /><div className="stat-value">{stats?.totalUsers || 0}</div><div className="stat-label">Total Users</div></div>
        <div className="stat-card"><FiDollarSign className="stat-icon" /><div className="stat-value">₹{stats?.totalRevenue || 0}</div><div className="stat-label">Revenue</div></div>
      </div>
      <div className="glass-card">
        <h2 style={{ marginBottom: '1rem' }}>Recent Bookings</h2>
        {stats?.recentBookings?.length ? (
          <div className="table-wrapper">
            <table>
              <thead><tr><th>User</th><th>Turf</th><th>Sport</th><th>Status</th></tr></thead>
              <tbody>
                {stats.recentBookings.map(b => (
                  <tr key={b._id}>
                    <td>{b.user?.name || '-'}</td>
                    <td>{b.turf?.name || '-'}</td>
                    <td>{b.turf?.sportType || '-'}</td>
                    <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty-state">No bookings yet.</p>}
      </div>
    </div>
  );
};

export default Dashboard;
