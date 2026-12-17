import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function MethodPage() {
  const { company } = useSite();
  const [sub, setSub] = useState(null);

  useEffect(() => {
    document.title = `Methodology | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/about')
      .then((data) => {
        if (data.subpages) setSub(data.subpages);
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
            <Link to="/about">About Us</Link>
            <span>/</span>
            <span>Methodology</span>
          </div>
          <h1>Our Methodology</h1>
          <p>{sub?.method_subtitle || 'Working incessantly to leverage disciplined engineering and client trust into scalable, high-impact digital solutions.'}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">Execution Approach</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              {sub?.method_heading || 'How Fidaato Plans, Engineers & Delivers'}
            </h2>
            {sub?.method_p1 && <p>{sub.method_p1}</p>}
            {sub?.method_p2 && <p>{sub.method_p2}</p>}

            <div className="grid-2" style={{ marginTop: '1.5rem' }}>
              <div className="card">
                <div className="icon-badge"><Icon name="search" /></div>
                <h3 className="card-title">1. Discovery &amp; Intent</h3>
                <p>Mapping business objectives, target user intent, and SEO architecture before design begins.</p>
              </div>
              <div className="card">
                <div className="icon-badge"><Icon name="layout" /></div>
                <h3 className="card-title">2. Wireframe &amp; Prototype</h3>
                <p>Responsive UI/UX layouts optimized for speed, accessibility, and multi-device screens.</p>
              </div>
              <div className="card">
                <div className="icon-badge"><Icon name="code" /></div>
                <h3 className="card-title">3. Agile Build &amp; QA</h3>
                <p>Clean MERN / API engineering tested across browsers, resolutions, and security boundaries.</p>
              </div>
              <div className="card">
                <div className="icon-badge"><Icon name="server" /></div>
                <h3 className="card-title">4. Launch &amp; Growth</h3>
                <p>Cloud deployment, SSL setup, search engine indexing, and continuous technical maintenance.</p>
              </div>
            </div>
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.9rem' }}>About Navigation</h3>
              <ul className="sidebar-nav-list">
                <li><Link className="sidebar-nav-link" to="/about">Company Overview</Link></li>
                <li><Link className="sidebar-nav-link active" to="/method">Methodology</Link></li>
                <li><Link className="sidebar-nav-link" to="/vision">Our Vision</Link></li>
                <li><Link className="sidebar-nav-link" to="/team">Our Team</Link></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.65rem' }}>Start Your Build</h3>
              <p style={{ marginBottom: '1rem' }}>Looking for predictable engineering timelines and clean code?</p>
              <Link className="btn btn-primary btn-block" to="/contact">Request Consultation</Link>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
