import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function PortfolioPage() {
  const { company } = useSite();
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = `Portfolio & Case Studies | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/portfolio')
      .then((data) => {
        if (Array.isArray(data.portfolio)) setProjects(data.portfolio);
      })
      .catch(() => {});
  }, []);

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Portfolio</span>
          </div>
          <h1>Portfolio &amp; Delivered Solutions</h1>
          <p>Selected websites, enterprise ERP/CRM systems, RFID automation platforms, and SEO campaigns built by Fidaato.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <button type="button" className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
              All Projects ({projects.length})
            </button>
            <button type="button" className={`filter-btn ${filter === 'web' ? 'active' : ''}`} onClick={() => setFilter('web')}>
              Web &amp; Portals
            </button>
            <button type="button" className={`filter-btn ${filter === 'software' ? 'active' : ''}`} onClick={() => setFilter('software')}>
              Software, ERP &amp; RFID
            </button>
            <button type="button" className={`filter-btn ${filter === 'seo' ? 'active' : ''}`} onClick={() => setFilter('seo')}>
              SEO &amp; Growth
            </button>
          </div>

          <div className="grid-3">
            {filtered.map((item) => (
              <div className="card card-hover" key={item._id || item.title} style={{ padding: 0, overflow: 'hidden' }}>
                <div className={`project-banner ${item.bannerVariant || ''}`}>
                  <span className="project-cat">{item.categoryLabel}</span>
                  <h3>{item.title}</h3>
                </div>
                <div style={{ padding: '1.35rem 1.5rem 1.6rem' }}>
                  <p style={{ fontSize: '.9rem', marginBottom: '.8rem' }}>
                    <strong>Client:</strong> {item.clientName}
                  </p>
                  <p>{item.summary}</p>
                  <div className="tag-row">
                    {(item.tags || []).map((tag, tidx) => (
                      <span className="tag" key={tidx}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link className="btn btn-primary" to="/contact">
              Discuss Your Project With Us <Icon name="arrow-right" className="icon-sm" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
