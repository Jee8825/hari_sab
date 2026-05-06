import { MdSportsSoccer } from 'react-icons/md';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <MdSportsSoccer /> <span>TurfBook</span>
        <p>Book your favorite sports turf online.</p>
      </div>
      <div className="footer-links">
        <a href="/turfs">Browse Turfs</a>
        <a href="/login">Login</a>
        <a href="/register">Sign Up</a>
      </div>
      <div className="footer-copy">&copy; 2024 TurfBook. All rights reserved.</div>
    </div>
  </footer>
);

export default Footer;
