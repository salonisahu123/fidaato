import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function ServicesPage() {
  const { company, services: siteServices } = useSite();
  const [services, setServices] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    document.title = `IT & Digital Services | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/services')
      .then((data) => {
        if (Array.isArray(data.services)) setServices(data.services);
      })
      .catch(() => {});
  }, []);

  const list = services.length ? services : siteServices;
  const categories = useMemo(() => ['All', ...Array.from(new Set(list.map((s) => s.category).filter(Boolean)))], [list]);
  const filtered = category === 'All' ? list : list.filter((s) => s.category === category);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>
          <h1>IT, Web, Software &amp; Digital Services</h1>
          <p>Explore all {list.length} specialized Fidaato service divisions—each managed dynamically via MongoDB CMS.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filtered.map((srv) => (
              <div className="card card-hover" key={srv._id || srv.slug}>
                <div className="icon-badge"><Icon name={srv.icon || 'code'} /></div>
                <span className="tag" style={{ marginBottom: '.7rem' }}>{srv.category}</span>
                <h3 className="card-title">{srv.title}</h3>
                <p style={{ marginBottom: '1.15rem' }}>{srv.short}</p>
                <Link className="card-link" to={`/${srv.slug}`}>
                  View Service Details <Icon name="arrow-right" className="icon-sm" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
