import { Link } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';
import './TurfCard.css';

const TurfCard = ({ turf }) => (
  <Link to={`/turfs/${turf._id}`} className="turf-card glass-card fade-in">
    <div className="turf-card-img">
      <img src={turf.image} alt={turf.name} loading="lazy" />
      <span className="turf-sport-badge">{turf.sportType}</span>
    </div>
    <div className="turf-card-body">
      <h3>{turf.name}</h3>
      <p className="turf-location"><FiMapPin /> {turf.location}</p>
      <div className="turf-card-footer">
        <span className="turf-price">₹{turf.pricePerHour}<small>/hr</small></span>
        <span className="btn btn-primary btn-sm">Book Now</span>
      </div>
    </div>
  </Link>
);

export default TurfCard;
