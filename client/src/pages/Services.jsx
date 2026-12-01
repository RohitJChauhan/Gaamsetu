import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/services')
      .then((res) => setServices(res.data))
      .catch(() => setError('Could not load services.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1>Government Help Centre</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && services.length === 0 && <p>No services published yet.</p>}

      {services.map((s) => (
        <Link key={s.id} to={`/services/${s.slug}`} className="card link-card">
          <h3>{s.name_en} / {s.name_gu}</h3>
          <p>{s.description_en}</p>
        </Link>
      ))}
    </section>
  );
}