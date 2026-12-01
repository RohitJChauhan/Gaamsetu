import { useEffect, useState } from 'react';
import api from '../api';

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

export default function Updates() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // load categories once
  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  // reload announcements whenever the filter or search changes
  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get('/announcements', {
        params: { category: category || undefined, q: query || undefined, limit: 50 },
      })
      .then((res) => setItems(res.data.data))
      .catch(() => setError('Could not load updates. Please try again.'))
      .finally(() => setLoading(false));
  }, [category, query]);

  function handleSearch(e) {
    e.preventDefault();
    setQuery(searchText.trim());
  }

  return (
    <section>
      <h1>Village Updates</h1>

      <form className="toolbar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search updates..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name_en} / {c.name_gu}
            </option>
          ))}
        </select>
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && items.length === 0 && <p>No updates found.</p>}

      {items.map((a) => (
        <article key={a.id} className={`card ${a.is_important ? 'important' : ''}`}>
          <div className="meta">
            <span className="badge">{a.category_en}</span>
            {a.is_important ? <span className="badge warn">Important</span> : null}
            <span className="date">{formatDate(a.published_at)}</span>
          </div>
          <h3>{a.title}</h3>
          <p>{a.content}</p>
        </article>
      ))}
    </section>
  );
}