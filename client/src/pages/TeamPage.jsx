import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function TeamPage() {
  const { company } = useSite();
  const [sub, setSub] = useState(null);

  useEffect(() => {
    document.title = `Our Team | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/about')
      .then((data) => {
        if (data.subpages) setSub(data.subpages);
      })
      .catch(() => {});
  }, []);

  const roles = [
    { icon: 'layout', title: 'UI/UX & Web Designers', desc: 'Crafting intuitive, brand-aligned responsive interfaces that look sharp on every screen size.' },
    { icon: 'code', title: 'Full-Stack MERN Engineers', desc: 'Building fast React applications, Node/Express APIs, and scalable database architectures.' },
    { icon: 'database', title: 'Software & ERP Architects', desc: 'Engineering billing, inventory, HR, CRM, and RFID/biometric automation systems.' },
    { icon: 'search', title: 'SEO & Growth Specialists', desc: 'Driving measurable search rankings, organic traffic, and online brand visibility.' },
  ];

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/about">About Us</Link>
            <span>/</span>
            <span>Our Team</span>
          </div>
          <h1>Our Engineering &amp; Design Team</h1>
          <p>{sub?.team_subtitle || 'Designers, programmers, database administrators, and SEO engineers selected through rigorous technical evaluation.'}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">People Behind Fidaato</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              {sub?.team_heading || 'Handpicked Talent Committed to Technical Excellence'}
            </h2>
            <p>{sub?.team_intro || 'Team Fidaato brings together experienced UI/UX designers, full-stack web developers, software engineers, and database administrators selected after thorough technical testing and evaluation.'}</p>

            <div className="grid-2" style={{ marginTop: '1.5rem' }}>
              {roles.map((r, idx) => (
                <div className="card" key={idx}>
                  <div className="icon-badge"><Icon name={r.icon} /></div>
                  <h3 className="card-title">{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.9rem' }}>About Navigation</h3>
              <ul className="sidebar-nav-list">
                <li><Link className="sidebar-nav-link" to="/about">Company Overview</Link></li>
                <li><Link className="sidebar-nav-link" to="/method">Methodology</Link></li>
                <li><Link className="sidebar-nav-link" to="/vision">Our Vision</Link></li>
                <li><Link className="sidebar-nav-link active" to="/team">Our Team</Link></li>
              </ul>
            </div>
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.65rem' }}>Grow With Fidaato</h3>
              <p style={{ marginBottom: '1rem' }}>Students looking for hands-on guidance can apply for industrial training.</p>
              <Link className="btn btn-primary btn-block" to="/reg">Apply for Training</Link>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
