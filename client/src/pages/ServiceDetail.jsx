import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function ServiceDetail() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/services/${slug}`)
      .then((res) => setService(res.data))
      .catch((err) =>
        setError(err.response?.status === 404 ? 'Service not found.' : 'Could not load service.')
      )
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <Link to="/services">← Back to services</Link>
      <h1>{service.name_en} / {service.name_gu}</h1>
      <p>{service.description_en}</p>
      {service.department && <p><strong>Department:</strong> {service.department}</p>}

      <h2>Documents checklist</h2>
      {service.documents.length === 0 ? (
        <p>Document list not added yet.</p>
      ) : (
        <ul className="checklist">
          {service.documents.map((d) => (
            <li key={d.id}>
              {d.name_en} / {d.name_gu}
              {d.note_en && <small> – {d.note_en}</small>}
            </li>
          ))}
        </ul>
      )}

      <h2>How to apply</h2>
      {service.steps.length === 0 ? (
        <p>Steps not added yet.</p>
      ) : (
        <ol>
          {service.steps.map((s) => (
            <li key={s.id}>{s.description_en}</li>
          ))}
        </ol>
      )}

      <div className="links">
        {service.application_url && (
          <a href={service.application_url} target="_blank" rel="noreferrer" className="btn">
            Official application link
          </a>
        )}
        {service.official_source_url && (
          <a href={service.official_source_url} target="_blank" rel="noreferrer">
            Source of this information
          </a>
        )}
      </div>
      {service.last_verified_on && (
        <p className="date">
          Last verified: {new Date(service.last_verified_on).toLocaleDateString('en-IN')}
        </p>
      )}
      <p className="disclaimer">
        Information only. This may change, so verify with the official website or your local office.
      </p>
    </section>
  );
}