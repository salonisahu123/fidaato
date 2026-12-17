import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function ContactPage() {
  const { company, services: siteServices } = useSite();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  const [contactPage, setContactPage] = useState(null);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    service: preselectedService,
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState([]);

  useEffect(() => {
    document.title = `Contact Us | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/contact-page')
      .then((data) => {
        if (data.contactPage) setContactPage(data.contactPage);
        if (Array.isArray(data.services)) setServices(data.services);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const serviceOptions = services.length ? services : siteServices;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');
    setFieldErrors([]);
    try {
      const data = await apiRequest('/contact', {
        method: 'POST',
        body: form,
      });
      setSuccessMsg(data.message || 'Your message has been submitted successfully.');
      setForm({
        name: '',
        email: '',
        mobile: '',
        service: preselectedService,
        subject: '',
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Unable to send message.');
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
            <span>Contact</span>
          </div>
          <h1>{contactPage?.hero_title || 'Contact Information'}</h1>
          <p>{contactPage?.hero_subtitle || 'We would love to hear about your project requirements and how Fidaato Software Solution can help you grow.'}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div className="card">
            <span className="eyebrow">{contactPage?.form_eyebrow || 'Quick Contact Form'}</span>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '.45rem' }}>{contactPage?.form_heading || 'Send Us a Message'}</h2>
            <p style={{ marginBottom: '1.4rem' }}>
              {contactPage?.form_intro || 'Fill out the form below for project quotes, custom web designing, ERP/CRM demos, or outsourcing inquiries.'}
            </p>

            {successMsg && (
              <div className="alert alert-success">
                <strong>Thank you!</strong> {successMsg}
              </div>
            )}
            {(errorMsg || fieldErrors.length > 0) && (
              <div className="alert alert-error">
                <strong>{errorMsg || 'Please check the form inputs:'}</strong>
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
                  <label htmlFor="cName">Your Name *</label>
                  <input
                    id="cName"
                    className="form-control"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cEmail">Email Address *</label>
                  <input
                    id="cEmail"
                    type="email"
                    className="form-control"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cMobile">Phone / Mobile Number</label>
                  <input
                    id="cMobile"
                    className="form-control"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+91 9XXXXXXXXX"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cService">Interested Service</label>
                  <select
                    id="cService"
                    className="form-control"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">General Inquiry</option>
                    {serviceOptions.map((srv) => (
                      <option key={srv._id || srv.slug} value={srv.title}>{srv.title}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group full">
                  <label htmlFor="cSubject">Subject *</label>
                  <input
                    id="cSubject"
                    className="form-control"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Brief subject of your inquiry"
                  />
                </div>
                <div className="form-group full">
                  <label htmlFor="cMessage">Project Details / Message *</label>
                  <textarea
                    id="cMessage"
                    className="form-control"
                    rows="5"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your website, software, SEO, or IT outsourcing goals..."
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '1.15rem' }} disabled={submitting}>
                {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
              </button>
            </form>
          </div>

          <aside className="sidebar-stack">
            {(company.offices || []).map((office, idx) => (
              <div className="card" key={idx}>
                <div className="icon-badge"><Icon name="map-pin" /></div>
                <h3 className="card-title">{office.city}</h3>
                <p style={{ marginBottom: '.45rem' }}>{office.address}</p>
                <p style={{ marginBottom: '.3rem' }}><strong>Phone:</strong> {office.phone}</p>
                <p style={{ marginBottom: 0 }}>
                  <strong>Email:</strong> <a href={`mailto:${office.email}`}>{office.email}</a>
                </p>
              </div>
            ))}

            {contactPage?.map_embed_url && (
              <div className="map-frame">
                <iframe
                  title="Fidaato Infotech Office Map"
                  src={contactPage.map_embed_url}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </aside>
        </div>
      </section>
    </Layout>
  );
}
