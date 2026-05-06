import { useState, useEffect } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';
import './BookingModal.css';

const BookingModal = ({ turf, onClose, onBooked }) => {
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (date && turf) {
      API.get(`/turfs/${turf._id}/booked-slots?date=${date}`)
        .then(res => setBookedSlots(res.data))
        .catch(() => setBookedSlots([]));
    }
  }, [date, turf]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!date || !slot) return toast.error('Select date and slot');
    setLoading(true);
    try {
      await API.post('/bookings', { turfId: turf._id, date, slot });
      toast.success('Booking confirmed!');
      onBooked?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>Book {turf.name}</h2>
        <p className="modal-price">₹{turf.pricePerHour} / hour</p>
        <form onSubmit={handleBook}>
          <div className="form-group">
            <label>Select Date</label>
            <input type="date" value={date} min={today} onChange={e => { setDate(e.target.value); setSlot(''); }} required />
          </div>
          {date && (
            <div className="form-group">
              <label>Select Time Slot</label>
              <div className="slots-grid">
                {turf.availableSlots?.map(s => {
                  const isBooked = bookedSlots.includes(s);
                  return (
                    <button type="button" key={s} disabled={isBooked}
                      className={`slot-btn ${slot === s ? 'active' : ''} ${isBooked ? 'booked' : ''}`}
                      onClick={() => !isBooked && setSlot(s)}>
                      {s} {isBooked && '(Booked)'}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading || !slot}>
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
