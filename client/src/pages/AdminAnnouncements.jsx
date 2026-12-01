import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const emptyForm = { title: '', content: '', category_id: '', is_important: false };

export default function AdminAnnouncements() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem('gaamsetu_token');
    navigate('/admin/login');
  }

  // if the server says the token is bad or expired, send the admin to login
  function handleError(err, fallback) {
    if (err.response?.status === 401) {
      logout();
      return;
    }
    setError(err.response?.data?.message || fallback);
  }

  async function loadItems() {
    try {
      const res = await api.get('/announcements', { params: { limit: 50 } });
      setItems(res.data.data);
    } catch (err) {
      handleError(err, 'Could not load announcements.');
    }
  }

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data));
    loadItems();
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      if (editingId) {
        await api.put(`/admin/announcements/${editingId}`, form);
        setMessage('Announcement updated.');
      } else {
        await api.post('/admin/announcements', form);
        setMessage('Announcement added.');
      }
      setForm(emptyForm);
      setEditingId(null);
      loadItems();
    } catch (err) {
      handleError(err, 'Could not save announcement.');
    }
  }

  function startEdit(a) {
    setEditingId(a.id);
    setForm({
      title: a.title,
      content: a.content,
      category_id: a.category_id,
      is_important: !!a.is_important,
    });
    setMessage('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this announcement?')) return;
    setError('');
    setMessage('');
    try {
      await api.delete(`/admin/announcements/${id}`);
      setMessage('Announcement deleted.');
      loadItems();
    } catch (err) {
      handleError(err, 'Could not delete announcement.');
    }
  }

  return (
    <section>
      <div className="admin-head">
        <h1>Manage Announcements</h1>
        <button onClick={logout}>Logout</button>
      </div>

      <form className="card" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Edit announcement' : 'Add announcement'}</h3>
        <label>Title</label>
        <input name="title" value={form.title} onChange={handleChange} required />
        <label>Content</label>
        <textarea name="content" rows="4" value={form.content} onChange={handleChange} required />
        <label>Category</label>
        <select name="category_id" value={form.category_id} onChange={handleChange} required>
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name_en} / {c.name_gu}</option>
          ))}
        </select>
        <label className="check">
          <input type="checkbox" name="is_important" checked={form.is_important} onChange={handleChange} />
          Mark as important
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <div className="row">
          <button type="submit">{editingId ? 'Update' : 'Add'}</button>
          {editingId && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      <h2>Existing announcements</h2>
      {items.length === 0 && <p>No announcements yet.</p>}
      {items.map((a) => (
        <div key={a.id} className="card">
          <div className="meta">
            <span className="badge">{a.category_en}</span>
            {a.is_important ? <span className="badge warn">Important</span> : null}
          </div>
          <h3>{a.title}</h3>
          <div className="row">
            <button onClick={() => startEdit(a)}>Edit</button>
            <button className="danger" onClick={() => handleDelete(a.id)}>Delete</button>
          </div>
        </div>
      ))}
    </section>
  );
}