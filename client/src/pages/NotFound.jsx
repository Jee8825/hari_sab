import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="page container" style={{ textAlign: 'center', paddingTop: '5rem' }}>
    <h1 style={{ fontSize: '6rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '1rem' }}>404</h1>
    <p style={{ fontSize: '1.25rem', color: 'var(--text2)', marginBottom: '2rem' }}>Page not found</p>
    <Link to="/" className="btn btn-primary">Go Home</Link>
  </div>
);

export default NotFound;
