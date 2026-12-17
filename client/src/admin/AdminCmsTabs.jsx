import React, { useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const ICON_OPTIONS = [
  'layout', 'code', 'cpu', 'search', 'megaphone', 'database',
  'radio', 'film', 'server', 'globe', 'users', 'briefcase',
  'graduation', 'flask',
];

const EMPTY_SERVICE = {
  _id: '',
  title: '',
  slug: '',
  icon: 'code',
  category: 'Engineering',
  sortOrder: 1,
  quote: '',
  short: '',
  paragraphs: '',
  highlightsTitle: 'Key Highlights',
  highlights: '',
  deliverables: '',
  isActive: true,
};

export function ServicesCmsTab({ services, onReload, notify }) {
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);

  const editItem = (srv) => {
    setForm({
      _id: srv._id,
      title: srv.title || '',
      slug: srv.slug || '',
      icon: srv.icon || 'code',
      category: srv.category || 'Engineering',
      sortOrder: srv.sortOrder ?? 1,
      quote: srv.quote || '',
      short: srv.short || '',
      paragraphs: (srv.paragraphs || []).join('\n'),
      highlightsTitle: srv.highlightsTitle || 'Key Highlights',
      highlights: (srv.highlights || []).join('\n'),
      deliverables: (srv.deliverables || []).join('\n'),
      isActive: srv.isActive !== false,
    });
  };

  const resetForm = () => setForm({ ...EMPTY_SERVICE, sortOrder: services.length + 1 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      delete payload._id;
      const res = form._id
        ? await apiRequest(`/admin/services/${form._id}`, { method: 'PUT', auth: true, body: payload })
        : await apiRequest('/admin/services', { method: 'POST', auth: true, body: payload });
      notify('success', res.message || 'Service saved!');
      if (!form._id) resetForm();
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete service "${title}"?`)) return;
    try {
      const res = await apiRequest(`/admin/services/${id}`, { method: 'DELETE', auth: true });
      notify('success', res.message || 'Service deleted.');
      if (form._id === id) resetForm();
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Delete failed.');
    }
  };

  return (
    <div className="admin-split">
      <div className="card" style={{ padding: '1rem' }}>
        <div className="admin-toolbar">
          <h3 className="card-title">All Services ({services.length})</h3>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>+ New Service</button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((srv) => {
                const isEditing = form._id === srv._id;
                return (
                  <tr key={srv._id} style={isEditing ? { background: '#eff6ff' } : undefined}>
                    <td>
                      <strong>{srv.title}</strong>
                      {isEditing && <span className="tag" style={{ marginLeft: '.45rem', background: '#dbeafe', color: '#1d4ed8' }}>Editing</span>}
                      <div style={{ fontSize: '.78rem', color: 'var(--muted)' }}>/{srv.slug}</div>
                    </td>
                    <td><span className="tag">{srv.category}</span></td>
                    <td>
                      <span className={`badge-status ${srv.isActive ? 'resolved' : 'new'}`}>
                        {srv.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td>
                      <div className="inline-actions">
                        <button type="button" className={`btn btn-sm ${isEditing ? 'btn-primary' : 'btn-outline'}`} onClick={() => editItem(srv)}>
                          Edit
                        </button>
                        <button type="button" className="btn btn-sm btn-danger-sm" onClick={() => handleDelete(srv._id, srv.title)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`card admin-editor-card ${form._id ? 'editing' : ''}`}>
        <div className="admin-toolbar">
          <h3 className="card-title">{form._id ? `Edit Service: ${form.title}` : 'Add New Service'}</h3>
          {form._id && (
            <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>Cancel</button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full">
              <label>Service Title *</label>
              <input className="form-control" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label>URL Slug</label>
              <input className="form-control" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-from-title" />
            </div>
            <div className="form-group">
              <label>Icon</label>
              <select className="form-control" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Category *</label>
              <input className="form-control" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Sort Order</label>
              <input type="number" className="form-control" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} />
            </div>
            <div className="form-group full">
              <label>Hero Quote *</label>
              <input className="form-control" required value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Short Card Description *</label>
              <textarea className="form-control" rows="2" required value={form.short} onChange={(e) => setForm({ ...form, short: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Paragraphs (one per line)</label>
              <textarea className="form-control" rows="4" value={form.paragraphs} onChange={(e) => setForm({ ...form, paragraphs: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Highlights Title</label>
              <input className="form-control" value={form.highlightsTitle} onChange={(e) => setForm({ ...form, highlightsTitle: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Highlights (one per line)</label>
              <textarea className="form-control" rows="3" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Deliverables (one per line)</label>
              <textarea className="form-control" rows="3" value={form.deliverables} onChange={(e) => setForm({ ...form, deliverables: e.target.value })} />
            </div>
            <div className="form-group full">
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '.5rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
                <span>Active on Website</span>
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={saving}>
            {saving ? 'Saving...' : form._id ? 'Update Service' : 'Create Service'}
          </button>
        </form>
      </div>
    </div>
  );
}

const EMPTY_TRACK = {
  _id: '',
  title: '',
  slug: '',
  icon: 'graduation',
  duration: '4 Weeks / 6 Weeks / Major Project',
  eligibility: 'B.E. / B.Tech / MCA / BCA / IT Graduates',
  quote: '',
  paragraphs: '',
  modules: '',
  sortOrder: 1,
  isActive: true,
};

export function TracksCmsTab({ tracks, onReload, notify }) {
  const [form, setForm] = useState(EMPTY_TRACK);
  const [saving, setSaving] = useState(false);

  const editItem = (tr) => {
    setForm({
      _id: tr._id,
      title: tr.title || '',
      slug: tr.slug || '',
      icon: tr.icon || 'graduation',
      duration: tr.duration || '',
      eligibility: tr.eligibility || '',
      quote: tr.quote || '',
      paragraphs: (tr.paragraphs || []).join('\n'),
      modules: (tr.modules || []).join('\n'),
      sortOrder: tr.sortOrder ?? 1,
      isActive: tr.isActive !== false,
    });
  };

  const resetForm = () => setForm({ ...EMPTY_TRACK, sortOrder: tracks.length + 1 });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      delete payload._id;
      const res = form._id
        ? await apiRequest(`/admin/tracks/${form._id}`, { method: 'PUT', auth: true, body: payload })
        : await apiRequest('/admin/tracks', { method: 'POST', auth: true, body: payload });
      notify('success', res.message || 'Training track saved!');
      if (!form._id) resetForm();
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Failed to save track.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete track "${title}"?`)) return;
    try {
      const res = await apiRequest(`/admin/tracks/${id}`, { method: 'DELETE', auth: true });
      notify('success', res.message || 'Track deleted.');
      if (form._id === id) resetForm();
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Delete failed.');
    }
  };

  return (
    <div className="admin-split">
      <div className="card" style={{ padding: '1rem' }}>
        <div className="admin-toolbar">
          <h3 className="card-title">Training Tracks ({tracks.length})</h3>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>+ New Track</button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Track Title</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tracks.map((tr) => {
                const isEditing = form._id === tr._id;
                return (
                  <tr key={tr._id} style={isEditing ? { background: '#eff6ff' } : undefined}>
                    <td>
                      <strong>{tr.title}</strong>
                      {isEditing && <span className="tag" style={{ marginLeft: '.45rem', background: '#dbeafe', color: '#1d4ed8' }}>Editing</span>}
                      <div style={{ fontSize: '.78rem', color: 'var(--muted)' }}>/tracks/{tr.slug}</div>
                    </td>
                    <td>{tr.duration}</td>
                    <td>
                      <div className="inline-actions">
                        <button type="button" className={`btn btn-sm ${isEditing ? 'btn-primary' : 'btn-outline'}`} onClick={() => editItem(tr)}>Edit</button>
                        <button type="button" className="btn btn-sm btn-danger-sm" onClick={() => handleDelete(tr._id, tr.title)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`card admin-editor-card ${form._id ? 'editing' : ''}`}>
        <div className="admin-toolbar">
          <h3 className="card-title">{form._id ? `Edit Track: ${form.title}` : 'Add Training Track'}</h3>
          {form._id && <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>Cancel</button>}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full">
              <label>Track Title *</label>
              <input className="form-control" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label>URL Slug</label>
              <input className="form-control" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Icon</label>
              <select className="form-control" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
            <div className="form-group full">
              <label>Duration *</label>
              <input className="form-control" required value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Eligibility *</label>
              <input className="form-control" required value={form.eligibility} onChange={(e) => setForm({ ...form, eligibility: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Hero Quote</label>
              <input className="form-control" value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Overview Paragraphs (one per line)</label>
              <textarea className="form-control" rows="3" value={form.paragraphs} onChange={(e) => setForm({ ...form, paragraphs: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Curriculum Modules (one per line)</label>
              <textarea className="form-control" rows="4" value={form.modules} onChange={(e) => setForm({ ...form, modules: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={saving}>
            {saving ? 'Saving...' : form._id ? 'Update Track' : 'Create Track'}
          </button>
        </form>
      </div>
    </div>
  );
}

const EMPTY_PORTFOLIO = {
  _id: '',
  title: '',
  category: 'web',
  categoryLabel: 'Web Portal',
  clientName: '',
  summary: '',
  tags: '',
  bannerVariant: '',
};

export function PortfolioCmsTab({ portfolio, onReload, notify }) {
  const [form, setForm] = useState(EMPTY_PORTFOLIO);
  const [saving, setSaving] = useState(false);

  const editItem = (p) => {
    setForm({
      _id: p._id,
      title: p.title || '',
      category: p.category || 'web',
      categoryLabel: p.categoryLabel || '',
      clientName: p.clientName || '',
      summary: p.summary || '',
      tags: (p.tags || []).join(', '),
      bannerVariant: p.bannerVariant || '',
    });
  };

  const resetForm = () => setForm(EMPTY_PORTFOLIO);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      delete payload._id;
      const res = form._id
        ? await apiRequest(`/admin/portfolio/${form._id}`, { method: 'PUT', auth: true, body: payload })
        : await apiRequest('/admin/portfolio', { method: 'POST', auth: true, body: payload });
      notify('success', res.message || 'Project saved!');
      if (!form._id) resetForm();
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;
    try {
      const res = await apiRequest(`/admin/portfolio/${id}`, { method: 'DELETE', auth: true });
      notify('success', res.message || 'Project removed.');
      if (form._id === id) resetForm();
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Delete failed.');
    }
  };

  return (
    <div className="admin-split">
      <div className="card" style={{ padding: '1rem' }}>
        <div className="admin-toolbar">
          <h3 className="card-title">Portfolio Projects ({portfolio.length})</h3>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>+ New Project</button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Client</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((p) => {
                const isEditing = form._id === p._id;
                return (
                  <tr key={p._id} style={isEditing ? { background: '#eff6ff' } : undefined}>
                    <td>
                      <strong>{p.title}</strong>
                      {isEditing && <span className="tag" style={{ marginLeft: '.45rem', background: '#dbeafe', color: '#1d4ed8' }}>Editing</span>}
                    </td>
                    <td>{p.clientName}</td>
                    <td><span className="tag">{p.categoryLabel}</span></td>
                    <td>
                      <div className="inline-actions">
                        <button type="button" className={`btn btn-sm ${isEditing ? 'btn-primary' : 'btn-outline'}`} onClick={() => editItem(p)}>Edit</button>
                        <button type="button" className="btn btn-sm btn-danger-sm" onClick={() => handleDelete(p._id, p.title)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`card admin-editor-card ${form._id ? 'editing' : ''}`}>
        <div className="admin-toolbar">
          <h3 className="card-title">{form._id ? `Edit Project: ${form.title}` : 'Add Portfolio Project'}</h3>
          {form._id && <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>Cancel</button>}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full">
              <label>Project Title *</label>
              <input className="form-control" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Filter Key</label>
              <select className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="web">web</option>
                <option value="software">software</option>
                <option value="seo">seo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Category Label *</label>
              <input className="form-control" required value={form.categoryLabel} onChange={(e) => setForm({ ...form, categoryLabel: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Client Name *</label>
              <input className="form-control" required value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Banner Color Variant</label>
              <select className="form-control" value={form.bannerVariant} onChange={(e) => setForm({ ...form, bannerVariant: e.target.value })}>
                <option value="">Default Blue Gradient</option>
                <option value="alt-1">alt-1 (Navy-Blue)</option>
                <option value="alt-2">alt-2 (Emerald-Cyan)</option>
                <option value="alt-3">alt-3 (Indigo)</option>
              </select>
            </div>
            <div className="form-group full">
              <label>Summary *</label>
              <textarea className="form-control" rows="3" required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
            </div>
            <div className="form-group full">
              <label>Tags (comma separated)</label>
              <input className="form-control" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="React, Node.js, MongoDB" />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={saving}>
            {saving ? 'Saving...' : form._id ? 'Update Project' : 'Add Project'}
          </button>
        </form>
      </div>
    </div>
  );
}

export function AboutCmsTab({ about, aboutSubpages, onReload, notify }) {
  const [form, setForm] = useState({
    hero_title: '',
    hero_subtitle: '',
    eyebrow: '',
    main_heading: '',
    paragraph_1: '',
    paragraph_2: '',
    paragraph_3: '',
    highlights_heading: '',
    highlights: '',
    method_subtitle: '',
    method_heading: '',
    method_p1: '',
    method_p2: '',
    vision_subtitle: '',
    vision_heading: '',
    team_subtitle: '',
    team_heading: '',
    team_intro: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      hero_title: about?.hero_title || '',
      hero_subtitle: about?.hero_subtitle || '',
      eyebrow: about?.eyebrow || '',
      main_heading: about?.main_heading || '',
      paragraph_1: about?.paragraph_1 || '',
      paragraph_2: about?.paragraph_2 || '',
      paragraph_3: about?.paragraph_3 || '',
      highlights_heading: about?.highlights_heading || '',
      highlights: (about?.highlights || []).join('\n'),
      method_subtitle: aboutSubpages?.method_subtitle || '',
      method_heading: aboutSubpages?.method_heading || '',
      method_p1: aboutSubpages?.method_p1 || '',
      method_p2: aboutSubpages?.method_p2 || '',
      vision_subtitle: aboutSubpages?.vision_subtitle || '',
      vision_heading: aboutSubpages?.vision_heading || '',
      team_subtitle: aboutSubpages?.team_subtitle || '',
      team_heading: aboutSubpages?.team_heading || '',
      team_intro: aboutSubpages?.team_intro || '',
    });
  }, [about, aboutSubpages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiRequest('/admin/about', { method: 'PUT', auth: true, body: form });
      notify('success', res.message || 'About pages updated!');
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Failed to update About pages.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3 className="card-title" style={{ marginBottom: '1rem' }}>About Us &amp; Subpages CMS (/about, /method, /vision, /team)</h3>
      <div className="form-grid">
        <div className="form-group full"><label>About Hero Title</label><input className="form-control" value={form.hero_title} onChange={(e) => setForm({ ...form, hero_title: e.target.value })} /></div>
        <div className="form-group full"><label>About Hero Subtitle</label><textarea className="form-control" rows="2" value={form.hero_subtitle} onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })} /></div>
        <div className="form-group"><label>Eyebrow</label><input className="form-control" value={form.eyebrow} onChange={(e) => setForm({ ...form, eyebrow: e.target.value })} /></div>
        <div className="form-group"><label>Main Heading</label><input className="form-control" value={form.main_heading} onChange={(e) => setForm({ ...form, main_heading: e.target.value })} /></div>
        <div className="form-group full"><label>Paragraph 1</label><textarea className="form-control" rows="3" value={form.paragraph_1} onChange={(e) => setForm({ ...form, paragraph_1: e.target.value })} /></div>
        <div className="form-group full"><label>Paragraph 2</label><textarea className="form-control" rows="3" value={form.paragraph_2} onChange={(e) => setForm({ ...form, paragraph_2: e.target.value })} /></div>
        <div className="form-group full"><label>Paragraph 3</label><textarea className="form-control" rows="3" value={form.paragraph_3} onChange={(e) => setForm({ ...form, paragraph_3: e.target.value })} /></div>
        <div className="form-group full"><label>Highlights Heading</label><input className="form-control" value={form.highlights_heading} onChange={(e) => setForm({ ...form, highlights_heading: e.target.value })} /></div>
        <div className="form-group full"><label>Highlights (one per line)</label><textarea className="form-control" rows="4" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} /></div>

        <div className="form-group full"><hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '.5rem 0' }} /><h4>Methodology (/method)</h4></div>
        <div className="form-group full"><label>Method Hero Subtitle</label><input className="form-control" value={form.method_subtitle} onChange={(e) => setForm({ ...form, method_subtitle: e.target.value })} /></div>
        <div className="form-group full"><label>Method Heading</label><input className="form-control" value={form.method_heading} onChange={(e) => setForm({ ...form, method_heading: e.target.value })} /></div>
        <div className="form-group full"><label>Method Paragraph 1</label><textarea className="form-control" rows="2" value={form.method_p1} onChange={(e) => setForm({ ...form, method_p1: e.target.value })} /></div>
        <div className="form-group full"><label>Method Paragraph 2</label><textarea className="form-control" rows="2" value={form.method_p2} onChange={(e) => setForm({ ...form, method_p2: e.target.value })} /></div>

        <div className="form-group full"><hr style={{ border: 0, borderTop: '1px solid var(--border)', margin: '.5rem 0' }} /><h4>Vision (/vision) &amp; Team (/team)</h4></div>
        <div className="form-group"><label>Vision Heading</label><input className="form-control" value={form.vision_heading} onChange={(e) => setForm({ ...form, vision_heading: e.target.value })} /></div>
        <div className="form-group"><label>Vision Subtitle</label><input className="form-control" value={form.vision_subtitle} onChange={(e) => setForm({ ...form, vision_subtitle: e.target.value })} /></div>
        <div className="form-group"><label>Team Heading</label><input className="form-control" value={form.team_heading} onChange={(e) => setForm({ ...form, team_heading: e.target.value })} /></div>
        <div className="form-group"><label>Team Subtitle</label><input className="form-control" value={form.team_subtitle} onChange={(e) => setForm({ ...form, team_subtitle: e.target.value })} /></div>
        <div className="form-group full"><label>Team Intro Paragraph</label><textarea className="form-control" rows="2" value={form.team_intro} onChange={(e) => setForm({ ...form, team_intro: e.target.value })} /></div>
      </div>
      <button type="submit" className="btn btn-primary" style={{ marginTop: '1.1rem' }} disabled={saving}>
        {saving ? 'Saving About CMS...' : 'Update About & Subpages'}
      </button>
    </form>
  );
}

export function SettingsCmsTab({ settings, onReload, notify }) {
  const [company, setCompany] = useState({});
  const [home, setHome] = useState({ spotlight_points: '' });
  const [contactPage, setContactPage] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings?.company) setCompany(settings.company);
    if (settings?.home) {
      setHome({
        ...settings.home,
        spotlight_points: Array.isArray(settings.home.spotlight_points)
          ? settings.home.spotlight_points.join('\n')
          : settings.home.spotlight_points || '',
      });
    }
    if (settings?.contact_page) setContactPage(settings.contact_page);
  }, [settings]);

  const updateOffice = (idx, field, val) => {
    const offices = [...(company.offices || [])];
    offices[idx] = { ...offices[idx], [field]: val };
    setCompany({ ...company, offices });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiRequest('/admin/settings', {
        method: 'PUT',
        auth: true,
        body: { company, home, contact_page: contactPage },
      });
      notify('success', res.message || 'Site settings saved!');
      await onReload();
    } catch (err) {
      notify('error', err.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3 className="card-title" style={{ marginBottom: '1rem' }}>Home, Contact Page, Offices &amp; Notification Settings</h3>
      <div className="form-grid">
        <div className="form-group"><label>Company Name</label><input className="form-control" value={company.company_name || ''} onChange={(e) => setCompany({ ...company, company_name: e.target.value })} /></div>
        <div className="form-group"><label>Topbar Badge Text</label><input className="form-control" value={company.topbar_badge_text || ''} onChange={(e) => setCompany({ ...company, topbar_badge_text: e.target.value })} /></div>
        <div className="form-group"><label>Landline Phone</label><input className="form-control" value={company.phone_landline || ''} onChange={(e) => setCompany({ ...company, phone_landline: e.target.value })} /></div>
        <div className="form-group"><label>Mobile Phone</label><input className="form-control" value={company.phone_mobile || ''} onChange={(e) => setCompany({ ...company, phone_mobile: e.target.value })} /></div>
        <div className="form-group"><label>Primary Email</label><input className="form-control" value={company.email_primary || ''} onChange={(e) => setCompany({ ...company, email_primary: e.target.value })} /></div>
        <div className="form-group"><label>Alert Notification Email</label><input className="form-control" value={company.notification_email || ''} onChange={(e) => setCompany({ ...company, notification_email: e.target.value })} /></div>
        <div className="form-group full"><label>Footer Description</label><textarea className="form-control" rows="2" value={company.description || ''} onChange={(e) => setCompany({ ...company, description: e.target.value })} /></div>

        {(company.offices || []).map((office, idx) => (
          <React.Fragment key={idx}>
            <div className="form-group full"><hr style={{ border: 0, borderTop: '1px solid var(--border)' }} /><h4>Office {idx + 1}</h4></div>
            <div className="form-group"><label>City / Label</label><input className="form-control" value={office.city || ''} onChange={(e) => updateOffice(idx, 'city', e.target.value)} /></div>
            <div className="form-group"><label>Office Phone</label><input className="form-control" value={office.phone || ''} onChange={(e) => updateOffice(idx, 'phone', e.target.value)} /></div>
            <div className="form-group"><label>Office Email</label><input className="form-control" value={office.email || ''} onChange={(e) => updateOffice(idx, 'email', e.target.value)} /></div>
            <div className="form-group"><label>Address</label><input className="form-control" value={office.address || ''} onChange={(e) => updateOffice(idx, 'address', e.target.value)} /></div>
          </React.Fragment>
        ))}

        <div className="form-group full"><hr style={{ border: 0, borderTop: '1px solid var(--border)' }} /><h4>Home Page Hero &amp; Welcome</h4></div>
        <div className="form-group full"><label>Home Hero Eyebrow</label><input className="form-control" value={home.hero_eyebrow || ''} onChange={(e) => setHome({ ...home, hero_eyebrow: e.target.value })} /></div>
        <div className="form-group full"><label>Home Hero Title</label><input className="form-control" value={home.hero_title || ''} onChange={(e) => setHome({ ...home, hero_title: e.target.value })} /></div>
        <div className="form-group full"><label>Home Hero Lead</label><textarea className="form-control" rows="2" value={home.hero_lead || ''} onChange={(e) => setHome({ ...home, hero_lead: e.target.value })} /></div>
        <div className="form-group full"><label>Welcome Heading</label><input className="form-control" value={home.welcome_heading || ''} onChange={(e) => setHome({ ...home, welcome_heading: e.target.value })} /></div>
        <div className="form-group full"><label>Spotlight Heading</label><input className="form-control" value={home.spotlight_heading || ''} onChange={(e) => setHome({ ...home, spotlight_heading: e.target.value })} /></div>
        <div className="form-group full"><label>Spotlight Points (one per line)</label><textarea className="form-control" rows="4" value={home.spotlight_points || ''} onChange={(e) => setFormSpotlight(home, setHome, e.target.value)} /></div>

        <div className="form-group full"><hr style={{ border: 0, borderTop: '1px solid var(--border)' }} /><h4>Contact Page (/contact)</h4></div>
        <div className="form-group"><label>Contact Hero Title</label><input className="form-control" value={contactPage.hero_title || ''} onChange={(e) => setContactPage({ ...contactPage, hero_title: e.target.value })} /></div>
        <div className="form-group"><label>Form Heading</label><input className="form-control" value={contactPage.form_heading || ''} onChange={(e) => setContactPage({ ...contactPage, form_heading: e.target.value })} /></div>
        <div className="form-group full"><label>Contact Hero Subtitle</label><input className="form-control" value={contactPage.hero_subtitle || ''} onChange={(e) => setContactPage({ ...contactPage, hero_subtitle: e.target.value })} /></div>
        <div className="form-group full"><label>Google Map Embed URL</label><input className="form-control" value={contactPage.map_embed_url || ''} onChange={(e) => setContactPage({ ...contactPage, map_embed_url: e.target.value })} /></div>
      </div>

      <button type="submit" className="btn btn-primary" style={{ marginTop: '1.15rem' }} disabled={saving}>
        {saving ? 'Saving Settings...' : 'Save Site & Contact Settings'}
      </button>
    </form>
  );
}

function setFormSpotlight(home, setHome, value) {
  setHome({ ...home, spotlight_points: value });
}
