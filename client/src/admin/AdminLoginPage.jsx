import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, getToken, setToken } from '../api/client';
import Icon from '../components/Icon';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@fidaato.in');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = 'Admin Login | Fidaato Infotech Pvt. Ltd.';
    if (getToken()) {
      apiRequest('/auth/me', { auth: true })
        .then(() => navigate('/admin/dashboard', { replace: true }))
        .catch(() => setToken(''));
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: { email, password },
      });
      setToken(data.token);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #071324, #0f172a 60%, #1e3a8a)', display: 'grid', placeItems: 'center', padding: '1.5rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '440px', padding: '2rem', borderRadius: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.85rem', marginBottom: '1.35rem' }}>
          <img src="/images/fidaato-logo.png" alt="Fidaato Logo" width="44" height="44" style={{ borderRadius: '10px', objectFit: 'contain' }} />
          <div>
            <h1 style={{ fontSize: '1.35rem', margin: 0 }}>Fidaato Admin CMS</h1>
            <p style={{ margin: 0, fontSize: '.85rem', color: 'var(--muted)' }}>MERN Dynamic Portal &amp; Lead Workspace</p>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label htmlFor="adminEmail">Admin Email</label>
            <input
              id="adminEmail"
              type="email"
              className="form-control"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@fidaato.in"
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="adminPass">Password</label>
            <input
              id="adminPass"
              type="password"
              className="form-control"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '.85rem' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '.35rem', fontWeight: 600 }}>
            <Icon name="globe" className="icon-xs" /> Back to Website
          </Link>
          <span style={{ color: 'var(--muted)' }}>Default: Fidaato@2026</span>
        </div>
      </div>
    </div>
  );
}
