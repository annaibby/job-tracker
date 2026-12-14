import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api/applications';
const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];
const emptyForm = { company: '', role: '', status: 'Applied', link: '', notes: '' };

export default function App() {
  const [apps, setApps] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');

  const loadApps = () => {
    const params = {};
    if (statusFilter) params.status = statusFilter;
    if (search) params.search = search;
    return axios
      .get(API, { params })
      .then((res) => setApps(res.data))
      .catch(() => setError('Could not load applications. Is the backend running?'))
      .finally(() => setLoading(false));
  };

  // Reload whenever a filter changes
  useEffect(() => {
    loadApps();
  }, [statusFilter, search]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(API, form)
      .then(() => {
        setForm(emptyForm);
        setError('');
        return loadApps();
      })
      .catch((err) => setError(err.response?.data?.message || 'Could not save application.'));
  };

  const updateStatus = (id, status) =>
    axios
      .put(`${API}/${id}`, { status })
      .then(loadApps)
      .catch(() => setError('Could not update status.'));

  const deleteApp = (id) =>
    axios
      .delete(`${API}/${id}`)
      .then(loadApps)
      .catch(() => setError('Could not delete application.'));

  if (loading) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <h1>Job Applications</h1>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
          <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
          <select name="status" value={form.status} onChange={handleChange}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input name="link" placeholder="Job link (optional)" value={form.link} onChange={handleChange} />
          <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
          <button type="submit">Add application</button>
        </form>
      </div>

      <div className="card form">
        <input
          placeholder="Search by company"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="card">
        {apps.length === 0 && <p className="muted">No applications found.</p>}
        {apps.map((app) => (
          <div key={app._id} className="app-item">
            <div>
              <strong>{app.company}</strong> <span className="muted">– {app.role}</span>
            </div>
            <div>
              <select value={app.status} onChange={(e) => updateStatus(app._id, e.target.value)}>
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>{' '}
              <button className="delete-btn" onClick={() => deleteApp(app._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}