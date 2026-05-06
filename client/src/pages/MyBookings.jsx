import { useEffect, useState } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = () => {
    setLoading(true);
    API.get('/bookings/my').then(r => setBookings(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await API.put(`/bookings/${id}/cancel`);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  if (loading) return <div className="spinner"></div>;

  return (
    <div className="page container fade-in">
      <h1 className="page-title">My Bookings</h1>
      {!bookings.length ? <div className="empty-state"><p>No bookings yet. Browse turfs to make your first booking!</p></div> : (
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Turf</th><th>Sport</th><th>Date</th><th>Slot</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b._id}>
                  <td style={{display:'flex',alignItems:'center',gap:'.75rem'}}>
                    {b.turf?.image && <img src={b.turf.image} alt="" style={{width:40,height:40,borderRadius:8,objectFit:'cover'}} />}
                    {b.turf?.name || 'Deleted Turf'}
                  </td>
                  <td>{b.turf?.sportType || '-'}</td>
                  <td>{new Date(b.date).toLocaleDateString()}</td>
                  <td>{b.slot}</td>
                  <td>₹{b.totalAmount}</td>
                  <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                  <td>
                    {b.status === 'confirmed' && <button className="btn btn-danger btn-sm" onClick={() => handleCancel(b._id)}>Cancel</button>}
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

export default MyBookings;
