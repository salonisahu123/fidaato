import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function HomePage() {
  const { company, services: siteServices } = useSite();
  const [home, setHome] = useState(null);
  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);

  useEffect(() => {
    document.title = `${company.company_name || 'Fidaato Infotech Pvt. Ltd.'} | Web Design, Software & IT Solutions`;
  }, [company.company_name]);

  useEffect(() => {
    let active = true;
    apiRequest('/home')
      .then((data) => {
        if (!active) return;
        setHome(data.home || null);
        setServices(data.services || []);
        setPortfolio(data.portfolio || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const displayServices = services.length ? services : siteServices;
  const stats = company.stats || [];
  const spotlightPoints = home?.spotlight_points || [
    'Fast loading with clean semantic HTML5 & CSS3',
    'Responsive experience across mobile, tablet & desktop',
    'Intuitive navigation & visitor-intent structure',
    'Built-in SEO best practices for higher rankings',
    'Custom CMS & E-Commerce readiness',
  ];
  const processSteps = home?.process_steps || [
    { step: '01 / Discovery', title: 'Requirement & Intent', text: 'We analyze your business goals, target audience, and technical requirements before designing.' },
    { step: '02 / Architecture', title: 'UI/UX & System Blueprint', text: 'Clean wireframes, responsive layouts, and modular MongoDB + Node.js architecture tailored to scale.' },
    { step: '03 / Engineering', title: 'React, API & QA Testing', text: 'Standards-compliant development with cross-browser, resolution, speed, and security verification.' },
    { step: '04 / Growth', title: 'Launch, SEO & Support', text: 'Smooth cloud deployment, search engine optimization, staff handover, and long-term maintenance.' },
  ];

  return (
    <Layout>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow eyebrow-light">
              {home?.hero_eyebrow || 'Fidaato Infotech Pvt. Ltd. • Bhopal & Bengaluru'}
            </span>
            <h1>{home?.hero_title || 'Modern Web Design, Custom Software & Scalable IT Solutions'}</h1>
            <p className="hero-lead">
              {home?.hero_lead ||
                'At Fidaato, innovation is a way of life. From SEO-first website designing and custom MERN portals to enterprise ERP/CRM software and live-project IT training, we help businesses and learners lead in the digital economy.'}
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/contact">Request Free Quote</Link>
              <Link className="btn btn-outline-light" to="/services">Explore All Services</Link>
              <Link className="btn btn-outline-light" to="/reg">IT Training Registration</Link>
            </div>
            <div className="hero-highlights">
              <span><Icon name="check" className="icon-sm" /> SEO-First Web Architecture</span>
              <span><Icon name="check" className="icon-sm" /> Responsive All-Device UI</span>
              <span><Icon name="check" className="icon-sm" /> Live Industry Training</span>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-head">
              <span className="hero-card-title">Full-Stack MERN &amp; Enterprise Delivery</span>
              <span className="status-pill">Live CMS</span>
            </div>
            <div className="tech-pill-grid">
              <span className="tech-pill">React &amp; Vite UI</span>
              <span className="tech-pill">Node &amp; Express API</span>
              <span className="tech-pill">MongoDB Atlas / Local</span>
              <span className="tech-pill">SEO &amp; Growth</span>
              <span className="tech-pill">ERP / CRM / MIS</span>
              <span className="tech-pill">RFID &amp; Biometric</span>
            </div>
            <div className="hero-mini-list">
              <Link className="hero-mini-item" to="/webdesign">
                <div>
                  <strong>Web Designing &amp; Redesign</strong>
                  <small style={{ display: 'block', color: 'rgba(226,232,240,.72)' }}>Fast, mobile-ready, search-optimized websites</small>
                </div>
                <Icon name="arrow-right" className="icon-sm" />
              </Link>
              <Link className="hero-mini-item" to="/softdevelop">
                <div>
                  <strong>Custom Software &amp; ERP/CRM</strong>
                  <small style={{ display: 'block', color: 'rgba(226,232,240,.72)' }}>Automate billing, inventory, HR &amp; workflows</small>
                </div>
                <Icon name="arrow-right" className="icon-sm" />
              </Link>
              <Link className="hero-mini-item" to="/training">
                <div>
                  <strong>Major / Minor IT Training</strong>
                  <small style={{ display: 'block', color: 'rgba(226,232,240,.72)' }}>Hands-on Web, SEO &amp; Software mentorship</small>
                </div>
                <Icon name="arrow-right" className="icon-sm" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map((st, idx) => (
            <div className="stat-box" key={idx}>
              <div className="stat-val">{st.value}</div>
              <div className="stat-label">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">{home?.welcome_eyebrow || 'Welcome To Fidaato'}</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              {home?.welcome_heading || 'Technology as an Extension of Human Intellect'}
            </h2>
            {home?.welcome_p1 && <p>{home.welcome_p1}</p>}
            {home?.welcome_p2 && <p>{home.welcome_p2}</p>}
            {home?.welcome_p3 && <p>{home.welcome_p3}</p>}
            <div className="hero-actions" style={{ marginTop: '1.25rem' }}>
              <Link className="btn btn-primary" to="/about">About Our Company</Link>
              <Link className="btn btn-outline" to="/method">Our Methodology</Link>
            </div>
          </div>

          <div className="card">
            <div className="icon-badge"><Icon name="layout" /></div>
            <h3 className="card-title">{home?.spotlight_heading || 'Why Businesses Choose Fidaato Web Designing'}</h3>
            <ul className="check-list" style={{ margin: '1rem 0 1.4rem' }}>
              {spotlightPoints.map((pt, idx) => (
                <li key={idx}>
                  <Icon name="check" className="icon-sm" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link className="card-link" to="/webdesign">
              Read Web Designing Details <Icon name="arrow-right" className="icon-sm" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head centered">
            <span className="eyebrow">Our Capabilities</span>
            <h2>Complete Suite of IT, Web &amp; Digital Services</h2>
            <p>Every service below is live-managed through MongoDB &amp; Admin CMS—click any card to view scope and deliverables.</p>
          </div>
          <div className="grid-3">
            {displayServices.map((srv) => (
              <div className="card card-hover" key={srv._id || srv.slug}>
                <div className="icon-badge"><Icon name={srv.icon || 'code'} /></div>
                <span className="tag" style={{ marginBottom: '.7rem' }}>{srv.category}</span>
                <h3 className="card-title">{srv.title}</h3>
                <p style={{ marginBottom: '1.1rem' }}>{srv.short}</p>
                <Link className="card-link" to={`/${srv.slug}`}>
                  View Service Details <Icon name="arrow-right" className="icon-sm" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head centered">
            <span className="eyebrow">How We Deliver</span>
            <h2>Structured 4-Step Execution Framework</h2>
            <p>Consistent software engineering standards from requirement analysis to launch and ongoing support.</p>
          </div>
          <div className="grid-4">
            {processSteps.map((step, idx) => (
              <div className="card" key={idx}>
                <span className="step-num">{step.step}</span>
                <h3 className="card-title">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2>Recent Web, ERP &amp; SEO Deliveries</h2>
            </div>
            <Link className="btn btn-outline" to="/portfolio">View Full Portfolio</Link>
          </div>
          <div className="grid-3">
            {portfolio.map((item) => (
              <div className="card card-hover" key={item._id || item.title} style={{ padding: 0, overflow: 'hidden' }}>
                <div className={`project-banner ${item.bannerVariant || ''}`}>
                  <span className="project-cat">{item.categoryLabel}</span>
                  <h3>{item.title}</h3>
                </div>
                <div style={{ padding: '1.35rem 1.5rem 1.6rem' }}>
                  <p style={{ fontSize: '.9rem', marginBottom: '.85rem' }}>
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
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <span className="eyebrow eyebrow-light">{company.cta_eyebrow}</span>
            <h2>{company.cta_heading}</h2>
            <p>{company.cta_text}</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-white" to="/contact">Start a Project</Link>
            <Link className="btn btn-outline-light" to="/reg">Join IT Training</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
