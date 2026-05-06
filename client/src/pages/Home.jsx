import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import TurfCard from '../components/TurfCard';
import { MdSportsCricket, MdSportsSoccer, MdSportsBasketball, MdSportsTennis } from 'react-icons/md';
import { GiShuttlecock, GiHockey } from 'react-icons/gi';
import './Home.css';

const sports = [
  { name: 'Cricket', icon: <MdSportsCricket /> },
  { name: 'Football', icon: <MdSportsSoccer /> },
  { name: 'Badminton', icon: <GiShuttlecock /> },
  { name: 'Tennis', icon: <MdSportsTennis /> },
  { name: 'Basketball', icon: <MdSportsBasketball /> },
  { name: 'Hockey', icon: <GiHockey /> },
];

const Home = () => {
  const [turfs, setTurfs] = useState([]);

  useEffect(() => {
    API.get('/turfs').then(r => setTurfs(r.data.slice(0, 6))).catch(() => {});
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <h1>Book Your <span>Game</span> Today</h1>
          <p>Find and book the best sports turfs near you. Cricket, Football, Badminton and more — all at your fingertips.</p>
          <div className="hero-actions">
            <Link to="/turfs" className="btn btn-primary">Explore Turfs</Link>
            <Link to="/register" className="btn btn-outline">Get Started</Link>
          </div>
        </div>
      </section>
      <section className="section container">
        <h2 className="section-title">Browse by Sport</h2>
        <div className="sports-grid">
          {sports.map(s => (
            <Link key={s.name} to={`/turfs?sport=${s.name}`} className="sport-card glass-card">
              <div className="sport-icon">{s.icon}</div>
              <span>{s.name}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section container">
        <h2 className="section-title">Featured Turfs</h2>
        {turfs.length ? (
          <div className="grid grid-3">{turfs.map(t => <TurfCard key={t._id} turf={t} />)}</div>
        ) : <p className="empty-state"><p>No turfs available yet.</p></p>}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/turfs" className="btn btn-outline">View All Turfs</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
