import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function AboutPage() {
  const { company } = useSite();
  const [about, setAbout] = useState(null);
  const [counts, setCounts] = useState({ services: 14, portfolio: 6, offices: 2 });

  useEffect(() => {
    document.title = `About Us | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/about')
      .then((data) => {
        if (data.about) setAbout(data.about);
        if (data.counts) setCounts(data.counts);
      })
      .catch(() => {});
  }, []);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <h1>{about?.hero_title || 'About Fidaato Infotech Pvt. Ltd.'}</h1>
          <p>{about?.hero_subtitle || 'Taking pride in every milestone—working steadily toward becoming India’s most trusted web, software, and IT outsourcing partner.'}</p>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div className="stat-box">
            <div className="stat-val">{counts.services}+</div>
            <div className="stat-label">Dynamic IT Services</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">{counts.portfolio}+</div>
            <div className="stat-label">Showcased Portfolio Deliveries</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">{counts.offices}</div>
            <div className="stat-label">Offices in India (Bhopal &amp; Bengaluru)</div>
          </div>
          <div className="stat-box">
            <div className="stat-val">100%</div>
            <div className="stat-label">Commitment to Quality &amp; Client Trust</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">{about?.eyebrow || 'Company Profile'}</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              {about?.main_heading || 'Recognized Web, Software & Training Solutions in India'}
            </h2>
            {about?.paragraph_1 && <p>{about.paragraph_1}</p>}
            {about?.paragraph_2 && <p>{about.paragraph_2}</p>}
            {about?.paragraph_3 && <p>{about.paragraph_3}</p>}

            <div className="card" style={{ marginTop: '1.5rem' }}>
              <h3 className="card-title" style={{ marginBottom: '.85rem' }}>
                {about?.highlights_heading || 'What Sets Fidaato Apart'}
              </h3>
              <ul className="check-list">
                {(about?.highlights || []).map((pt, idx) => (
                  <li key={idx}>
                    <Icon name="check" className="icon-sm" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.9rem' }}>Explore Fidaato</h3>
              <ul className="sidebar-nav-list">
                <li><Link className="sidebar-nav-link active" to="/about">Company Overview</Link></li>
                <li><Link className="sidebar-nav-link" to="/method">Our Methodology</Link></li>
                <li><Link className="sidebar-nav-link" to="/vision">Our Vision &amp; Values</Link></li>
                <li><Link className="sidebar-nav-link" to="/team">Our Engineering Team</Link></li>
                <li><Link className="sidebar-nav-link" to="/portfolio">Client Portfolio</Link></li>
              </ul>
            </div>

            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.65rem' }}>Work With Us</h3>
              <p style={{ marginBottom: '1rem' }}>Have a custom website, ERP software, or outsourcing requirement?</p>
              <Link className="btn btn-primary btn-block" to="/contact">Talk to Our Team</Link>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
