import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiRequest, getToken, setToken } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import { AboutCmsTab, PortfolioCmsTab, ServicesCmsTab, SettingsCmsTab, TracksCmsTab } from './AdminCmsTabs';

const TAB_TITLES = {
  overview: 'Dashboard Overview',
  notifications: 'Notifications Center',
  contacts: 'Contact Inquiries',
  training: 'Training Registrations',
  services: 'Services CMS',
  tracks: 'Training Tracks CMS',
  portfolio: 'Portfolio CMS',
  about: 'About & Subpages CMS',
  settings: 'Home & Contact CMS',
};

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'overview';
  const { refreshSite } = useSite();

  const [user, setUser] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [flash, setFlash] = useState(null);

  const [contactFilter, setContactFilter] = useState('all');
  const [contactQuery, setContactQuery] = useState('');
  const [contactStatuses, setContactStatuses] = useState({});

  const [regFilter, setRegFilter] = useState('all');
  const [regQuery, setRegQuery] = useState('');
  const [regStatuses, setRegStatuses] = useState({});

  const bellRef = useRef(null);

  const notify = useCallback((type, text) => {
    setFlash({ type, text });
  }, []);

  const loadDashboard = useCallback(async () => {
    try {
      const [meRes, dashRes] = await Promise.all([
        apiRequest('/auth/me', { auth: true }),
        apiRequest('/admin/dashboard', { auth: true }),
      ]);
      setUser(meRes.user);
      setData(dashRes);

      const cs = {};
      (dashRes.contacts || []).forEach((c) => { cs[c._id] = c.status; });
      setContactStatuses(cs);

      const rs = {};
      (dashRes.registrations || []).forEach((r) => { rs[r._id] = r.status; });
      setRegStatuses(rs);

      await refreshSite();
    } catch {
      setToken('');
      navigate('/admin/login', { replace: true });
    } finally {
      setLoading(false);
    }
  }, [navigate, refreshSite]);

  useEffect(() => {
    if (!getToken()) {
      navigate('/admin/login', { replace: true });
      return;
    }
    loadDashboard();
  }, [loadDashboard, navigate]);

  useEffect(() => {
    const title = TAB_TITLES[activeTab] || 'Admin Dashboard';
    document.title = `${title} | Fidaato Admin`;
  }, [activeTab]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (bellRef.current && !bellRef.current.contains(e.target)) {
        setBellOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const switchTab = (tab) => {
    setSearchParams({ tab });
    setSidebarOpen(false);
    setBellOpen(false);
    setFlash(null);
  };

  const handleLogout = () => {
    setToken('');
    navigate('/admin/login', { replace: true });
  };

  const filteredContacts = useMemo(() => {
    const list = data?.contacts || [];
    const q = contactQuery.trim().toLowerCase();
    return list.filter((c) => {
      if (contactFilter !== 'all' && c.status !== contactFilter) return false;
      if (!q) return true;
      return [c.name, c.email, c.mobile, c.subject, c.service].some((f) => String(f || '').toLowerCase().includes(q));
    });
  }, [data?.contacts, contactFilter, contactQuery]);

  const filteredRegs = useMemo(() => {
    const list = data?.registrations || [];
    const q = regQuery.trim().toLowerCase();
    return list.filter((r) => {
      if (regFilter !== 'all' && r.status !== regFilter) return false;
      if (!q) return true;
      return [r.name, r.email, r.mobile, r.college, r.track].some((f) => String(f || '').toLowerCase().includes(q));
    });
  }, [data?.registrations, regFilter, regQuery]);

  const saveContactStatus = async (id) => {
    try {
      const res = await apiRequest(`/admin/contacts/${id}/status`, {
        method: 'PATCH',
        auth: true,
        body: { status: contactStatuses[id] },
      });
      notify('success', res.message || 'Lead updated.');
      await loadDashboard();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const deleteContact = async (id) => {
    if (!window.confirm('Delete this contact inquiry?')) return;
    try {
      await apiRequest(`/admin/contacts/${id}`, { method: 'DELETE', auth: true });
      notify('success', 'Inquiry deleted.');
      await loadDashboard();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const saveRegStatus = async (id) => {
    try {
      const res = await apiRequest(`/admin/registrations/${id}/status`, {
        method: 'PATCH',
        auth: true,
        body: { status: regStatuses[id] },
      });
      notify('success', res.message || 'Registration updated.');
      await loadDashboard();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const deleteReg = async (id) => {
    if (!window.confirm('Delete this training registration?')) return;
    try {
      await apiRequest(`/admin/registrations/${id}`, { method: 'DELETE', auth: true });
      notify('success', 'Registration removed.');
      await loadDashboard();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const markNotifRead = async (n) => {
    try {
      await apiRequest(`/admin/notifications/${n._id}/read`, { method: 'PATCH', auth: true });
      await loadDashboard();
      if (n.linkTab) switchTab(n.linkTab);
    } catch {
      // ignore
    }
  };

  const markAllRead = async () => {
    try {
      const res = await apiRequest('/admin/notifications/read-all', { method: 'POST', auth: true });
      notify('success', res.message || 'Marked all read.');
      await loadDashboard();
    } catch (err) {
      notify('error', err.message);
    }
  };

  const clearReadNotifs = async () => {
    try {
      const res = await apiRequest('/admin/notifications/clear-read', { method: 'DELETE', auth: true });
      notify('success', res.message || 'Cleared read notifications.');
      await loadDashboard();
    } catch (err) {
      notify('error', err.message);
    }
  };

  if (loading && !data) {
    return <div style={{ padding: '3rem', textAlign: 'center', fontWeight: 600 }}>Loading Fidaato Admin Portal...</div>;
  }

  const counts = data?.counts || {};
  const notifications = data?.notifications || [];

  return (
    <div className="admin-shell">
      <div className="admin-layout">
        <div
          className="admin-backdrop"
          style={sidebarOpen ? { display: 'block', opacity: 1 } : undefined}
          onClick={() => setSidebarOpen(false)}
        />

        <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="admin-brand">
            <img src="/images/fidaato-logo.png" alt="Fidaato" width="38" height="38" style={{ borderRadius: '8px', objectFit: 'contain', background: '#fff', padding: '2px' }} />
            <div>
              <strong>Fidaato Admin</strong>
              <span>FULL DYNAMIC CMS</span>
            </div>
          </div>

          <div className="admin-nav-group">
            <span className="admin-nav-label">Workspace</span>
            <button type="button" className={`admin-nav-link ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => switchTab('overview')}>
              <span className="admin-nav-left"><Icon name="layout" className="icon-sm" /> Overview</span>
            </button>
            <button type="button" className={`admin-nav-link ${activeTab === 'contacts' ? 'active' : ''}`} onClick={() => switchTab('contacts')}>
              <span className="admin-nav-left"><Icon name="mail" className="icon-sm" /> Contact Leads</span>
              <span className="admin-pill">{counts.new_contacts || 0}</span>
            </button>
            <button type="button" className={`admin-nav-link ${activeTab === 'training' ? 'active' : ''}`} onClick={() => switchTab('training')}>
              <span className="admin-nav-left"><Icon name="graduation" className="icon-sm" /> Training Regs</span>
              <span className="admin-pill">{counts.pending_regs || 0}</span>
            </button>
          </div>

          <div className="admin-nav-group">
            <span className="admin-nav-label">Dynamic Website CMS</span>
            <button type="button" className={`admin-nav-link ${activeTab === 'services' ? 'active' : ''}`} onClick={() => switchTab('services')}>
              <span className="admin-nav-left"><Icon name="code" className="icon-sm" /> Services</span>
              <span className="admin-pill">{counts.services || 0}</span>
            </button>
            <button type="button" className={`admin-nav-link ${activeTab === 'tracks' ? 'active' : ''}`} onClick={() => switchTab('tracks')}>
              <span className="admin-nav-left"><Icon name="cpu" className="icon-sm" /> Training Tracks</span>
            </button>
            <button type="button" className={`admin-nav-link ${activeTab === 'portfolio' ? 'active' : ''}`} onClick={() => switchTab('portfolio')}>
              <span className="admin-nav-left"><Icon name="briefcase" className="icon-sm" /> Portfolio</span>
              <span className="admin-pill">{counts.portfolio || 0}</span>
            </button>
            <button type="button" className={`admin-nav-link ${activeTab === 'about' ? 'active' : ''}`} onClick={() => switchTab('about')}>
              <span className="admin-nav-left"><Icon name="users" className="icon-sm" /> About &amp; Subpages</span>
            </button>
            <button type="button" className={`admin-nav-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => switchTab('settings')}>
              <span className="admin-nav-left"><Icon name="globe" className="icon-sm" /> Home &amp; Contact CMS</span>
            </button>
          </div>

          <div className="admin-sidebar-foot">
            <Link to="/" className="admin-nav-link">
              <span className="admin-nav-left"><Icon name="globe" className="icon-sm" /> View Live Site</span>
            </Link>
            <button type="button" className="admin-nav-link" style={{ color: '#fda4af' }} onClick={handleLogout}>
              <span className="admin-nav-left"><Icon name="arrow-right" className="icon-sm" /> Logout</span>
            </button>
          </div>
        </aside>

        <div className="admin-main">
          <header className="admin-topbar">
            <div className="admin-topbar-left">
              <button type="button" className="admin-menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Menu">
                ☰
              </button>
              <div>
                <strong style={{ display: 'block', fontSize: '1.15rem' }}>{TAB_TITLES[activeTab] || 'Dashboard'}</strong>
                <small style={{ color: 'var(--muted)' }}>Fidaato Infotech Pvt. Ltd. • Admin Workspace</small>
              </div>
            </div>

            <div className="inline-actions">
              <div className="notif-wrap" ref={bellRef}>
                <button type="button" className="notif-btn" onClick={() => setBellOpen((o) => !o)} aria-label="Notifications">
                  <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  {(counts.unread_notifications || 0) > 0 && (
                    <span className="notif-count">{counts.unread_notifications}</span>
                  )}
                </button>

                <div className={`notif-dropdown ${bellOpen ? 'open' : ''}`}>
                  <div className="notif-head">
                    <span>Notifications ({counts.unread_notifications || 0} unread)</span>
                    <button type="button" className="btn btn-outline btn-sm" onClick={markAllRead}>Mark Read</button>
                  </div>
                  <div className="notif-list">
                    {notifications.length === 0 && (
                      <div style={{ padding: '1rem', color: 'var(--muted)', textAlign: 'center', fontSize: '.86rem' }}>
                        No notifications yet.
                      </div>
                    )}
                    {notifications.slice(0, 6).map((n) => (
                      <div key={n._id} className={`notif-item ${!n.isRead ? 'unread' : ''}`} onClick={() => markNotifRead(n)}>
                        <strong>{n.title}</strong>
                        <p>{n.message}</p>
                        <small>{new Date(n.createdAt).toLocaleString()}</small>
                      </div>
                    ))}
                  </div>
                  <div className="notif-foot">
                    <button type="button" className="btn btn-outline btn-sm btn-block" onClick={() => switchTab('notifications')}>
                      Open Notifications Center
                    </button>
                  </div>
                </div>
              </div>

              <div className="admin-user-chip">
                <span className="admin-avatar">FA</span>
                <span>{user?.name || 'Fidaato Admin'}</span>
              </div>
            </div>
          </header>

          <main className="admin-content">
            <div className="kpi-grid">
              <div className="kpi-card">
                <div>
                  <div className="stat-val">{counts.contacts || 0}</div>
                  <div className="stat-label">Contact Inquiries ({counts.new_contacts || 0} new)</div>
                </div>
                <div className="kpi-icon"><Icon name="mail" /></div>
              </div>
              <div className="kpi-card">
                <div>
                  <div className="stat-val" style={{ color: 'var(--primary)' }}>{counts.registrations || 0}</div>
                  <div className="stat-label">Training Regs ({counts.pending_regs || 0} pending)</div>
                </div>
                <div className="kpi-icon cyan"><Icon name="graduation" /></div>
              </div>
              <div className="kpi-card">
                <div>
                  <div className="stat-val">{counts.services || 0}</div>
                  <div className="stat-label">Dynamic Services</div>
                </div>
                <div className="kpi-icon green"><Icon name="code" /></div>
              </div>
              <div className="kpi-card" style={{ cursor: 'pointer' }} onClick={() => switchTab('notifications')}>
                <div>
                  <div className="stat-val">{counts.unread_notifications || 0}</div>
                  <div className="stat-label">Unread Notifications</div>
                </div>
                <div className="kpi-icon amber"><Icon name="megaphone" /></div>
              </div>
            </div>

            {flash && (
              <div className={`alert ${flash.type === 'error' ? 'alert-error' : 'alert-success'}`}>
                {flash.text}
              </div>
            )}

            {activeTab === 'overview' && (
              <div className="grid-2">
                <div className="card">
                  <div className="admin-toolbar">
                    <h3 className="card-title">Recent Contact Leads</h3>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => switchTab('contacts')}>Manage All</button>
                  </div>
                  {(data?.contacts || []).length === 0 ? (
                    <p>No contact inquiries yet. Submit one at /contact.</p>
                  ) : (
                    <div className="table-wrap">
                      <table className="data-table">
                        <thead><tr><th>Name</th><th>Subject</th><th>Status</th></tr></thead>
                        <tbody>
                          {data.contacts.slice(0, 5).map((c) => (
                            <tr key={c._id}>
                              <td><strong>{c.name}</strong><br /><small>{c.email}</small></td>
                              <td>{c.subject}</td>
                              <td><span className={`badge-status ${c.status}`}>{c.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="card">
                  <div className="admin-toolbar">
                    <h3 className="card-title">Recent Student Training Registrations</h3>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => switchTab('training')}>Manage All</button>
                  </div>
                  {(data?.registrations || []).length === 0 ? (
                    <p>No student registrations yet. Test signup at /reg.</p>
                  ) : (
                    <div className="table-wrap">
                      <table className="data-table">
                        <thead><tr><th>Student</th><th>Track</th><th>Status</th></tr></thead>
                        <tbody>
                          {data.registrations.slice(0, 5).map((r) => (
                            <tr key={r._id}>
                              <td><strong>{r.name}</strong><br /><small>{r.college}</small></td>
                              <td>{r.track}</td>
                              <td><span className={`badge-status ${r.status}`}>{r.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="card">
                <div className="admin-toolbar">
                  <div>
                    <h3 className="card-title">Notifications Center</h3>
                    <p style={{ margin: 0, fontSize: '.88rem' }}>Instant alerts whenever a Contact or Student Registration is submitted.</p>
                  </div>
                  <div className="inline-actions">
                    <button type="button" className="btn btn-outline btn-sm" onClick={markAllRead}>Mark All Read</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={clearReadNotifs}>Clear Read</button>
                  </div>
                </div>
                <div style={{ display: 'grid', gap: '.75rem' }}>
                  {notifications.length === 0 && <p>No notifications found.</p>}
                  {notifications.map((n) => (
                    <div key={n._id} className="card" style={{ padding: '1rem 1.2rem', background: n.isRead ? '#fff' : '#f8fbff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ display: 'flex', gap: '.5rem', alignItems: 'center', marginBottom: '.25rem' }}>
                          <span className="tag">{n.type}</span>
                          <small style={{ color: 'var(--muted)' }}>{new Date(n.createdAt).toLocaleString()}</small>
                        </div>
                        <strong>{n.title}</strong>
                        <p style={{ margin: '.2rem 0 0', fontSize: '.9rem' }}>{n.message}</p>
                      </div>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => markNotifRead(n)}>Open</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div className="card">
                <div className="admin-toolbar">
                  <div className="filter-bar" style={{ marginBottom: 0 }}>
                    {['all', 'new', 'in_progress', 'resolved'].map((st) => (
                      <button key={st} type="button" className={`filter-btn ${contactFilter === st ? 'active' : ''}`} onClick={() => setContactFilter(st)}>
                        {st === 'all' ? `All (${counts.contacts || 0})` : st.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                  <input className="form-control admin-search" placeholder="Search name, email, subject..." value={contactQuery} onChange={(e) => setContactQuery(e.target.value)} />
                </div>

                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr><th>Date</th><th>Name &amp; Contact</th><th>Service / Subject</th><th>Message</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {filteredContacts.map((c) => (
                        <tr key={c._id}>
                          <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                          <td>
                            <strong>{c.name}</strong><br />
                            <small>{c.email}</small><br />
                            <small>{c.mobile}</small>
                          </td>
                          <td>
                            {c.service && <span className="tag" style={{ marginBottom: '.25rem' }}>{c.service}</span>}
                            <div><strong>{c.subject}</strong></div>
                          </td>
                          <td style={{ maxWidth: '280px' }}>{c.message}</td>
                          <td><span className={`badge-status ${c.status}`}>{c.status}</span></td>
                          <td>
                            <div className="inline-actions">
                              <select
                                className="form-control"
                                style={{ width: '125px', padding: '.4rem .6rem' }}
                                value={contactStatuses[c._id] || c.status}
                                onChange={(e) => setContactStatuses({ ...contactStatuses, [c._id]: e.target.value })}
                              >
                                <option value="new">New</option>
                                <option value="in_progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                              </select>
                              <button type="button" className="btn btn-outline btn-sm" onClick={() => saveContactStatus(c._id)}>Save</button>
                              <button type="button" className="btn btn-sm btn-danger-sm" onClick={() => deleteContact(c._id)}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredContacts.length === 0 && (
                        <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--muted)' }}>No matching contact inquiries.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'training' && (
              <div className="card">
                <div className="admin-toolbar">
                  <div className="filter-bar" style={{ marginBottom: 0 }}>
                    {['all', 'pending', 'approved', 'enrolled', 'completed'].map((st) => (
                      <button key={st} type="button" className={`filter-btn ${regFilter === st ? 'active' : ''}`} onClick={() => setRegFilter(st)}>
                        {st === 'all' ? `All (${counts.registrations || 0})` : st}
                      </button>
                    ))}
                  </div>
                  <input className="form-control admin-search" placeholder="Search student, college, track..." value={regQuery} onChange={(e) => setRegQuery(e.target.value)} />
                </div>

                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr><th>Date</th><th>Student</th><th>Academic</th><th>Track</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {filteredRegs.map((r) => (
                        <tr key={r._id}>
                          <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                          <td>
                            <strong>{r.name}</strong><br />
                            <small>{r.email}</small><br />
                            <small>{r.mobile}</small>
                          </td>
                          <td>
                            <strong>{r.college}</strong><br />
                            <small>{r.course} • {r.branch} ({r.semester})</small>
                          </td>
                          <td><span className="tag">{r.track}</span></td>
                          <td><span className={`badge-status ${r.status}`}>{r.status}</span></td>
                          <td>
                            <div className="inline-actions">
                              <select
                                className="form-control"
                                style={{ width: '125px', padding: '.4rem .6rem' }}
                                value={regStatuses[r._id] || r.status}
                                onChange={(e) => setRegStatuses({ ...regStatuses, [r._id]: e.target.value })}
                              >
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="enrolled">Enrolled</option>
                                <option value="completed">Completed</option>
                              </select>
                              <button type="button" className="btn btn-outline btn-sm" onClick={() => saveRegStatus(r._id)}>Save</button>
                              <button type="button" className="btn btn-sm btn-danger-sm" onClick={() => deleteReg(r._id)}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredRegs.length === 0 && (
                        <tr><td colSpan="6" style={{ textAlign: 'center', color: 'var(--muted)' }}>No matching student registrations.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'services' && <ServicesCmsTab services={data?.services || []} onReload={loadDashboard} notify={notify} />}
            {activeTab === 'tracks' && <TracksCmsTab tracks={data?.tracks || []} onReload={loadDashboard} notify={notify} />}
            {activeTab === 'portfolio' && <PortfolioCmsTab portfolio={data?.portfolio || []} onReload={loadDashboard} notify={notify} />}
            {activeTab === 'about' && <AboutCmsTab about={data?.settings?.about} aboutSubpages={data?.settings?.about_subpages} onReload={loadDashboard} notify={notify} />}
            {activeTab === 'settings' && <SettingsCmsTab settings={data?.settings} onReload={loadDashboard} notify={notify} />}
          </main>
        </div>
      </div>
    </div>
  );
}
