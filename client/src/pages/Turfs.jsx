import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import TurfCard from '../components/TurfCard';

const Turfs = () => {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sport, setSport] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const sp = searchParams.get('sport');
    if (sp) setSport(sp);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (sport) params.sportType = sport;
    API.get('/turfs', { params })
      .then(r => setTurfs(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search, sport]);

  return (
    <div className="page container fade-in">
      <h1 className="page-title">Browse Turfs</h1>
      <div className="search-bar">
        <input placeholder="Search turfs..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={sport} onChange={e => setSport(e.target.value)}>
          <option value="">All Sports</option>
          {['Cricket','Football','Badminton','Tennis','Basketball','Hockey','Multi-Sport'].map(s =>
            <option key={s} value={s}>{s}</option>
          )}
        </select>
      </div>
      {loading ? <div className="spinner"></div> :
        turfs.length ? <div className="grid grid-3">{turfs.map(t => <TurfCard key={t._id} turf={t} />)}</div>
        : <div className="empty-state"><p>No turfs found.</p></div>
      }
    </div>
  );
};

export default Turfs;
