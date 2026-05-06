import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';
import { FiMapPin, FiClock, FiDollarSign } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './TurfDetail.css';

const TurfDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [turf, setTurf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    API.get(`/turfs/${id}`).then(r => setTurf(r.data)).catch(() => toast.error('Turf not found')).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner"></div>;
  if (!turf) return <div className="page container"><div className="empty-state"><p>Turf not found.</p></div></div>;

  return (
    <div className="page container fade-in">
      <div className="turf-detail">
        <div className="td-image"><img src={turf.image} alt={turf.name} /></div>
        <div className="td-info">
          <span className="turf-sport-badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>{turf.sportType}</span>
          <h1>{turf.name}</h1>
          <p className="td-location"><FiMapPin /> {turf.location}</p>
          <p className="td-desc">{turf.description}</p>
          <div className="td-meta">
            <div><FiDollarSign /> <strong>₹{turf.pricePerHour}</strong> per hour</div>
            <div><FiClock /> <strong>{turf.availableSlots?.length}</strong> slots available daily</div>
          </div>
          <div className="td-slots">
            <h3>Available Time Slots</h3>
            <div className="slots-grid">
              {turf.availableSlots?.map(s => <span key={s} className="slot-tag">{s}</span>)}
            </div>
          </div>
          {user ? (
            <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => setShowBooking(true)}>
              Book This Turf
            </button>
          ) : (
            <p style={{ color: 'var(--text3)', marginTop: '1.5rem' }}>Please <a href="/login" style={{ color: 'var(--primary)' }}>login</a> to book.</p>
          )}
        </div>
      </div>
      {showBooking && <BookingModal turf={turf} onClose={() => setShowBooking(false)} />}
    </div>
  );
};

export default TurfDetail;
