import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import toast from 'react-hot-toast';
import './Admin.css';

const empty = { name:'', location:'', sportType:'Cricket', pricePerHour:'', image:'', description:'', availableSlots:['6:00 AM - 7:00 AM','7:00 AM - 8:00 AM','8:00 AM - 9:00 AM','4:00 PM - 5:00 PM','5:00 PM - 6:00 PM','6:00 PM - 7:00 PM','7:00 PM - 8:00 PM','8:00 PM - 9:00 PM'] };

const ManageTurfs = () => {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...empty });
  const [saving, setSaving] = useState(false);

  const fetchTurfs = () => { setLoading(true); API.get('/turfs').then(r => setTurfs(r.data)).catch(() => {}).finally(() => setLoading(false)); };
  useEffect(() => { fetchTurfs(); }, []);

  const openAdd = () => { setEditing(null); setForm({ ...empty }); setShowModal(true); };
  const openEdit = (t) => { setEditing(t._id); setForm({ name:t.name, location:t.location, sportType:t.sportType, pricePerHour:t.pricePerHour, image:t.image, description:t.description||'', availableSlots:t.availableSlots||[] }); setShowModal(true); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editing) { await API.put(`/turfs/${editing}`, form); toast.success('Turf updated'); }
      else { await API.post('/turfs', form); toast.success('Turf created'); }
      setShowModal(false); fetchTurfs();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this turf?')) return;
    try { await API.delete(`/turfs/${id}`); toast.success('Turf deleted'); fetchTurfs(); }
    catch (err) { toast.error('Delete failed'); }
  };

  return (
    <div className="page container fade-in">
      <h1 className="page-title">Manage Turfs</h1>
      <div className="admin-nav">
        <Link to="/admin" className="btn btn-secondary btn-sm">Dashboard</Link>
        <Link to="/admin/turfs" className="btn btn-primary btn-sm">Manage Turfs</Link>
        <Link to="/admin/bookings" className="btn btn-secondary btn-sm">Manage Bookings</Link>
        <Link to="/admin/users" className="btn btn-secondary btn-sm">Manage Users</Link>
      </div>
      <button className="btn btn-primary" onClick={openAdd} style={{ marginBottom: '1.5rem' }}>+ Add Turf</button>
      {loading ? <div className="spinner"></div> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Image</th><th>Name</th><th>Location</th><th>Sport</th><th>Price/hr</th><th>Actions</th></tr></thead>
            <tbody>
              {turfs.map(t => (
                <tr key={t._id}>
                  <td><img src={t.image} alt="" style={{ width:50, height:35, objectFit:'cover', borderRadius:6 }} /></td>
                  <td>{t.name}</td><td>{t.location}</td><td>{t.sportType}</td><td>₹{t.pricePerHour}</td>
                  <td style={{ display:'flex', gap:'.5rem' }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => openEdit(t)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editing ? 'Edit Turf' : 'Add Turf'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Name</label><input value={form.name} onChange={e => setForm({...form, name:e.target.value})} required /></div>
              <div className="form-group"><label>Location</label><input value={form.location} onChange={e => setForm({...form, location:e.target.value})} required /></div>
              <div className="form-group"><label>Sport Type</label>
                <select value={form.sportType} onChange={e => setForm({...form, sportType:e.target.value})}>
                  {['Cricket','Football','Badminton','Tennis','Basketball','Hockey','Multi-Sport'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group"><label>Price/Hour (₹)</label><input type="number" value={form.pricePerHour} onChange={e => setForm({...form, pricePerHour:Number(e.target.value)})} required min={0} /></div>
              <div className="form-group"><label>Image URL</label><input value={form.image} onChange={e => setForm({...form, image:e.target.value})} /></div>
              <div className="form-group"><label>Description</label><textarea rows={3} value={form.description} onChange={e => setForm({...form, description:e.target.value})} /></div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTurfs;
