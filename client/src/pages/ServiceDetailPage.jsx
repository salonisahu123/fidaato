import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function ServiceDetailPage({ fixedSlug }) {
  const params = useParams();
  const slug = fixedSlug || params.slug;
  const { company, services: siteServices } = useSite();
  const [service, setService] = useState(null);
  const [allServices, setAllServices] = useState([]);
  const [related, setRelated] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);
    apiRequest(`/services/${slug}`)
      .then((data) => {
        if (!active) return;
        setService(data.service);
        setAllServices(data.services || []);
        setRelated(data.related || []);
        document.title = `${data.service.title} | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
      })
      .catch(() => {
        if (!active) return;
        setNotFound(true);
        document.title = `Service Not Found | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, company.company_name]);

  if (loading && !service) {
    return (
      <Layout>
        <section className="page-hero">
          <div className="container">
            <h1>Loading Service...</h1>
          </div>
        </section>
      </Layout>
    );
  }

  if (notFound || !service) {
    return (
      <Layout>
        <section className="page-hero">
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to="/services">Services</Link>
              <span>/</span>
              <span>Not Found</span>
            </div>
            <h1>Page or Service Not Found</h1>
            <p>The page you requested could not be found. Browse our complete IT and software services below.</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <Link className="btn btn-primary" to="/services">Browse All Services</Link>
          </div>
        </section>
      </Layout>
    );
  }

  const sidebarList = allServices.length ? allServices : siteServices;

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/services">Services</Link>
            <span>/</span>
            <span>{service.title}</span>
          </div>
          <span className="eyebrow eyebrow-light">{service.category}</span>
          <h1>{service.title}</h1>
          {service.quote && <p>“{service.quote}”</p>}
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', marginBottom: '1.25rem' }}>
              <div className="icon-badge" style={{ marginBottom: 0 }}>
                <Icon name={service.icon || 'code'} />
              </div>
              <div>
                <span className="eyebrow" style={{ marginBottom: '.15rem' }}>Service Overview</span>
                <h2 style={{ fontSize: '1.65rem' }}>{service.title}</h2>
              </div>
            </div>

            {(service.paragraphs || []).map((para, idx) => (
              <p key={idx} style={{ fontSize: '1.02rem' }}>{para}</p>
            ))}

            {(service.highlights || []).length > 0 && (
              <div className="card" style={{ marginTop: '1.6rem' }}>
                <h3 className="card-title" style={{ marginBottom: '1rem' }}>
                  {service.highlightsTitle || 'Key Highlights'}
                </h3>
                <ul className="check-list">
                  {service.highlights.map((item, idx) => (
                    <li key={idx}>
                      <Icon name="check" className="icon-sm" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(service.deliverables || []).length > 0 && (
              <div className="card" style={{ marginTop: '1.25rem' }}>
                <h3 className="card-title" style={{ marginBottom: '.85rem' }}>What We Deliver</h3>
                <div className="tag-row" style={{ marginTop: 0 }}>
                  {service.deliverables.map((del, idx) => (
                    <span className="tag" key={idx}>{del}</span>
                  ))}
                </div>
              </div>
            )}

            {related.length > 0 && (
              <div style={{ marginTop: '2.25rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>Related IT Solutions</h3>
                <div className="grid-3">
                  {related.map((rel) => (
                    <div className="card card-hover" key={rel._id || rel.slug}>
                      <div className="icon-badge"><Icon name={rel.icon || 'code'} /></div>
                      <h4 className="card-title">{rel.title}</h4>
                      <p style={{ marginBottom: '.9rem' }}>{rel.short}</p>
                      <Link className="card-link" to={`/${rel.slug}`}>
                        Explore <Icon name="arrow-right" className="icon-sm" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.7rem' }}>Request {service.title}</h3>
              <p style={{ marginBottom: '1rem' }}>
                Get a tailored proposal, timeline, and architecture plan from Fidaato’s team.
              </p>
              <Link className="btn btn-primary btn-block" to={`/contact?service=${encodeURIComponent(service.title)}`}>
                Get a Quote
              </Link>
            </div>

            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.9rem' }}>All Services ({sidebarList.length})</h3>
              <ul className="sidebar-nav-list">
                {sidebarList.map((item) => (
                  <li key={item._id || item.slug}>
                    <Link className={`sidebar-nav-link ${item.slug === service.slug ? 'active' : ''}`} to={`/${item.slug}`}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
