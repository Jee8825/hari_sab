import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX } from 'react-icons/fi';
import { MdSportsSoccer } from 'react-icons/md';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setOpen(false); };

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <MdSportsSoccer /> TurfBook
        </Link>
        <button className="nav-toggle" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          <Link to="/turfs" onClick={() => setOpen(false)}>Browse Turfs</Link>
          {user ? (
            <>
              <Link to="/my-bookings" onClick={() => setOpen(false)}>My Bookings</Link>
              <Link to="/profile" onClick={() => setOpen(false)}>Profile</Link>
              {user.role === 'admin' && <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>}
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
