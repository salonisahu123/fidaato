import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function RegistrationPage() {
  const { company, tracks } = useSite();
  const [searchParams] = useSearchParams();
  const preselectedTrack = searchParams.get('track') || '';

  const [form, setForm] = useState({
    name: '',
    college: '',
    course: '',
    branch: '',
    semester: '',
    track: preselectedTrack || 'Web Designing & Development Training',
    email: '',
    mobile: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState([]);

  useEffect(() => {
    document.title = `Student Training Registration | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    if (preselectedTrack) {
      setForm((prev) => ({ ...prev, track: preselectedTrack }));
    } else if (tracks.length && !form.track) {
      setForm((prev) => ({ ...prev, track: tracks[0].title }));
    }
  }, [preselectedTrack, tracks]);

  const trackOptions = tracks.length
    ? tracks.map((t) => t.title)
    : [
        'Web Designing & Development Training',
        'SEO & Digital Marketing Training',
        'Software Development Training',
      ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');
    setFieldErrors([]);
    try {
      const data = await apiRequest('/registrations', {
        method: 'POST',
        body: form,
      });
      setSuccessMsg(data.message || 'Registration submitted successfully!');
      setForm({
        name: '',
        college: '',
        course: '',
        branch: '',
        semester: '',
        track: preselectedTrack || trackOptions[0] || '',
        email: '',
        mobile: '',
        notes: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit registration.');
      if (Array.isArray(err.errors)) setFieldErrors(err.errors);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/training">Training</Link>
            <span>/</span>
            <span>Registration</span>
          </div>
          <h1>Student IT Training Registration</h1>
          <p>Enroll in Major / Minor Live-Project Training in Web Designing, MERN / Full-Stack Development, SEO, or Software Engineering.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div className="card">
            <span className="eyebrow">Online Enrollment</span>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '.45rem' }}>Training Registration Form</h2>
            <p style={{ marginBottom: '1.4rem' }}>
              All submissions are saved directly to MongoDB and trigger an instant coordinator alert.
            </p>

            {successMsg && (
              <div className="alert alert-success">
                <strong>Success:</strong> {successMsg}
              </div>
            )}
            {(errorMsg || fieldErrors.length > 0) && (
              <div className="alert alert-error">
                <strong>{errorMsg || 'Please fix the highlighted fields:'}</strong>
                {fieldErrors.length > 0 && (
                  <ul>
                    {fieldErrors.map((er, i) => <li key={i}>{er}</li>)}
                  </ul>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="regName">Full Name *</label>
                  <input
                    id="regName"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter student full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="regCollege">College / University *</label>
                  <input
                    id="regCollege"
                    className="form-control"
                    required
                    value={form.college}
                    onChange={(e) => setForm({ ...form, college: e.target.value })}
                    placeholder="e.g., RGPV / MANIT / LNCT"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="regCourse">Course *</label>
                  <select
                    id="regCourse"
                    className="form-control"
                    required
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                  >
                    <option value="">Select Course</option>
                    <option value="B.E. / B.Tech">B.E. / B.Tech</option>
                    <option value="MCA">MCA</option>
                    <option value="BCA">BCA</option>
                    <option value="M.Tech">M.Tech</option>
                    <option value="B.Sc (CS/IT)">B.Sc (CS/IT)</option>
                    <option value="Diploma / Other">Diploma / Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="regBranch">Branch / Specialization *</label>
                  <input
                    id="regBranch"
                    className="form-control"
                    required
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    placeholder="e.g., CSE / IT / EC"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="regSem">Semester / Year *</label>
                  <input
                    id="regSem"
                    className="form-control"
                    required
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: e.target.value })}
                    placeholder="e.g., 6th Sem / Final Year"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="regTrack">Training Track *</label>
                  <select
                    id="regTrack"
                    className="form-control"
                    required
                    value={form.track}
                    onChange={(e) => setForm({ ...form, track: e.target.value })}
                  >
                    {trackOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="regEmail">Email Address *</label>
                  <input
                    id="regEmail"
                    type="email"
                    className="form-control"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="student@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="regMobile">Mobile Number *</label>
                  <input
                    id="regMobile"
                    className="form-control"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                  />
                </div>
                <div className="form-group full">
                  <label htmlFor="regNotes">Project Topic or Preferred Batch Timing (Optional)</label>
                  <textarea
                    id="regNotes"
                    className="form-control"
                    rows="3"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share preferred timing, Bhopal/Bengaluru/Online mode, or any questions..."
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '1.15rem' }} disabled={submitting}>
                {submitting ? 'Submitting Registration...' : 'Submit Training Registration'}
              </button>
            </form>
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <div className="icon-badge"><Icon name="graduation" /></div>
              <h3 className="card-title" style={{ marginBottom: '.8rem' }}>Training Benefits</h3>
              <ul className="check-list">
                <li><Icon name="check" className="icon-sm" /><span>Live project architecture &amp; Git workflow</span></li>
                <li><Icon name="check" className="icon-sm" /><span>Mentorship from senior Fidaato engineers</span></li>
                <li><Icon name="check" className="icon-sm" /><span>Verified Major / Minor project certificate</span></li>
                <li><Icon name="check" className="icon-sm" /><span>Interview preparation &amp; portfolio review</span></li>
              </ul>
            </div>

            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.65rem' }}>Training Helpline</h3>
              <p style={{ marginBottom: '.45rem' }}><strong>Phone:</strong> {company.phone_landline} / {company.phone_mobile}</p>
              <p><strong>Email:</strong> {company.email_primary}</p>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
