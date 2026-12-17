import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function VisionPage() {
  const { company } = useSite();
  const [sub, setSub] = useState(null);

  useEffect(() => {
    document.title = `Our Vision | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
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
            <span>Our Vision</span>
          </div>
          <h1>Our Vision &amp; Values</h1>
          <p>{sub?.vision_subtitle || 'Delivering quality IT solutions backed by unbeatable customer service—acting as authentic technology partners for businesses everywhere.'}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">Vision Statement</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              {sub?.vision_heading || 'Building Future-Proof Technology Without Boundaries'}
            </h2>
            <p>
              Our core mission is simple: help organizations of every size harness reliable web engineering, enterprise automation, and search visibility without unnecessary complexity.
            </p>
            <div className="grid-2" style={{ marginTop: '1.5rem' }}>
              <div className="card">
                <div className="icon-badge"><Icon name="globe" /></div>
                <h3 className="card-title">Accessible Digital Growth</h3>
                <p>Empowering regional SMEs and global brands alike with scalable digital platforms.</p>
              </div>
              <div className="card">
                <div className="icon-badge"><Icon name="graduation" /></div>
                <h3 className="card-title">Bridging Industry Skills</h3>
                <p>Training university students on real software projects to prepare confident IT professionals.</p>
              </div>
            </div>
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.9rem' }}>About Navigation</h3>
              <ul className="sidebar-nav-list">
                <li><Link className="sidebar-nav-link" to="/about">Company Overview</Link></li>
                <li><Link className="sidebar-nav-link" to="/method">Methodology</Link></li>
                <li><Link className="sidebar-nav-link active" to="/vision">Our Vision</Link></li>
                <li><Link className="sidebar-nav-link" to="/team">Our Team</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
