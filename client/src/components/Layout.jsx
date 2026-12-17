import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import Icon from './Icon';

export default function Layout({ children }) {
  const { company, services, tracks } = useSite();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState('');

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown('');
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
    return () => document.body.classList.remove('nav-open');
  }, [menuOpen]);

  const toggleDropdown = (e, name) => {
    if (window.innerWidth <= 860) {
      e.preventDefault();
      setOpenDropdown((prev) => (prev === name ? '' : name));
    }
  };

  const isAboutActive = ['/about', '/method', '/vision', '/team'].includes(location.pathname);
  const isServicesActive =
    location.pathname.startsWith('/services') ||
    services.some((s) => location.pathname === `/${s.slug}`);
  const isTrainingActive =
    location.pathname === '/training' ||
    location.pathname === '/reg' ||
    location.pathname.startsWith('/tracks/') ||
    ['/tweb', '/tseo', '/tsoft'].includes(location.pathname);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <span className="topbar-item">
              <Icon name="map-pin" className="icon-sm" />
              <span>Bhopal (Indrapuri, BHEL) &amp; Bengaluru</span>
            </span>
            <a className="topbar-item" href={`tel:${String(company.phone_landline || '').replace(/[^0-9+]/g, '')}`}>
              <Icon name="phone" className="icon-sm" />
              <span>{company.phone_landline} / {company.phone_mobile}</span>
            </a>
          </div>
          <div className="topbar-right">
            <a className="topbar-item" href={`mailto:${company.email_primary}`}>
              <Icon name="mail" className="icon-sm" />
              <span>{company.email_primary}</span>
            </a>
            <Link className="topbar-badge" to="/reg">
              {company.topbar_badge_text || 'Training Registration Open'}
            </Link>
          </div>
        </div>
      </div>

      <header className="site-header" id="siteHeader">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Fidaato Home">
            <img src="/images/fidaato-logo.png" alt="Fidaato Logo" className="brand-logo" width="44" height="44" />
            <div className="brand-text">
              <span className="brand-name">{company.brand_short || 'Fidaato'}</span>
              <span className="brand-sub">Infotech Pvt. Ltd.</span>
            </div>
          </Link>

          <nav className={`main-nav ${menuOpen ? 'open' : ''}`} id="mainNav" aria-label="Primary Navigation">
            <ul className="nav-list">
              <li className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                  Home
                </Link>
              </li>

              <li className={`nav-item has-dropdown ${isAboutActive ? 'active' : ''} ${openDropdown === 'about' ? 'open' : ''}`}>
                <Link to="/about" className={`nav-link ${isAboutActive ? 'active' : ''}`} onClick={(e) => toggleDropdown(e, 'about')}>
                  <span>About Us</span>
                  <Icon name="chevron-down" className="icon-xs nav-caret" />
                </Link>
                <div className="dropdown-menu">
                  <Link to="/about" className={`dropdown-link ${location.pathname === '/about' ? 'active' : ''}`}>Company Overview</Link>
                  <Link to="/method" className={`dropdown-link ${location.pathname === '/method' ? 'active' : ''}`}>Methodology</Link>
                  <Link to="/vision" className={`dropdown-link ${location.pathname === '/vision' ? 'active' : ''}`}>Our Vision</Link>
                  <Link to="/team" className={`dropdown-link ${location.pathname === '/team' ? 'active' : ''}`}>Our Team</Link>
                </div>
              </li>

              <li className={`nav-item has-dropdown ${isServicesActive ? 'active' : ''} ${openDropdown === 'services' ? 'open' : ''}`}>
                <Link to="/services" className={`nav-link ${isServicesActive ? 'active' : ''}`} onClick={(e) => toggleDropdown(e, 'services')}>
                  <span>Services</span>
                  <Icon name="chevron-down" className="icon-xs nav-caret" />
                </Link>
                <div className="dropdown-menu dropdown-mega">
                  <Link to="/services" className={`dropdown-link ${location.pathname === '/services' ? 'active' : ''}`}>All Services</Link>
                  {services.map((svc) => {
                    const url = svc.slug === 'training' ? '/training' : `/${svc.slug}`;
                    const active = location.pathname === url || location.pathname === `/services/${svc.slug}`;
                    return (
                      <Link key={svc._id || svc.slug} to={url} className={`dropdown-link ${active ? 'active' : ''}`}>
                        {svc.title}
                      </Link>
                    );
                  })}
                </div>
              </li>

              <li className={`nav-item ${location.pathname === '/portfolio' ? 'active' : ''}`}>
                <Link to="/portfolio" className={`nav-link ${location.pathname === '/portfolio' ? 'active' : ''}`}>
                  Portfolio
                </Link>
              </li>

              <li className={`nav-item has-dropdown ${isTrainingActive ? 'active' : ''} ${openDropdown === 'training' ? 'open' : ''}`}>
                <Link to="/training" className={`nav-link ${isTrainingActive ? 'active' : ''}`} onClick={(e) => toggleDropdown(e, 'training')}>
                  <span>Training</span>
                  <Icon name="chevron-down" className="icon-xs nav-caret" />
                </Link>
                <div className="dropdown-menu">
                  <Link to="/training" className={`dropdown-link ${location.pathname === '/training' ? 'active' : ''}`}>Major / Minor Training</Link>
                  {tracks.map((track) => {
                    const url = ['tweb', 'tseo', 'tsoft'].includes(track.slug) ? `/${track.slug}` : `/tracks/${track.slug}`;
                    return (
                      <Link key={track._id || track.slug} to={url} className={`dropdown-link ${location.pathname === url ? 'active' : ''}`}>
                        {track.title}
                      </Link>
                    );
                  })}
                  <Link to="/reg" className={`dropdown-link ${location.pathname === '/reg' ? 'active' : ''}`}>Student Registration</Link>
                </div>
              </li>

              <li className={`nav-item ${location.pathname === '/contact' ? 'active' : ''}`}>
                <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>
                  Contact
                </Link>
              </li>
            </ul>

            <div className="nav-mobile-cta">
              <Link to="/contact" className="btn btn-primary btn-block">Request a Quote</Link>
            </div>
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="btn btn-primary btn-sm hide-mobile">Get a Quote</Link>
            <button
              type="button"
              className={`nav-toggle ${menuOpen ? 'active' : ''}`}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <main id="mainContent">{children}</main>

      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <span className="eyebrow eyebrow-light">{company.cta_eyebrow}</span>
            <h2>{company.cta_heading}</h2>
            <p>{company.cta_text}</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-white">
              Contact Our Team <Icon name="arrow-right" className="icon-sm" />
            </Link>
            <Link to="/reg" className="btn btn-outline-light">Join IT Training</Link>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand brand-footer">
              <img src="/images/fidaato-logo.png" alt="Fidaato Logo" className="brand-logo" width="44" height="44" />
              <div className="brand-text">
                <span className="brand-name">{company.brand_short || 'Fidaato'}</span>
                <span className="brand-sub">Software Solution</span>
              </div>
            </Link>
            <p className="footer-desc">{company.description}</p>
            <div className="social-links">
              <a href={company.social?.facebook || '#'} target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
              <a href={company.social?.twitter || '#'} aria-label="Twitter">X</a>
              <a href={company.social?.linkedin || '#'} aria-label="LinkedIn">IN</a>
              <a href={company.social?.youtube || '#'} aria-label="YouTube">YT</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/method">Methodology</Link></li>
              <li><Link to="/vision">Our Vision</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/admin/login">Admin Login</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Core Services</h4>
            <ul>
              {services.slice(0, 7).map((svc) => (
                <li key={svc._id || svc.slug}>
                  <Link to={svc.slug === 'training' ? '/training' : `/${svc.slug}`}>{svc.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Offices</h4>
            {(company.offices || []).map((office, idx) => (
              <div className="footer-office" key={idx}>
                <strong>{office.city}</strong>
                <p>{office.address}</p>
                <p>Phone: {office.phone}</p>
                <p>Email: <a href={`mailto:${office.email}`}>{office.email}</a></p>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>&copy; {new Date().getFullYear()} {company.company_name} (Fidaato Software Solution). Built with MERN Stack.</p>
            <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to top &uarr;
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
