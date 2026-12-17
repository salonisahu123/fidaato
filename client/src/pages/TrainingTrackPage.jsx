import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function TrainingTrackPage({ fixedSlug }) {
  const params = useParams();
  const slug = fixedSlug || params.slug;
  const { company, tracks: siteTracks } = useSite();
  const [track, setTrack] = useState(null);
  const [allTracks, setAllTracks] = useState([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setNotFound(false);
    apiRequest(`/tracks/${slug}`)
      .then((data) => {
        setTrack(data.track);
        setAllTracks(data.tracks || []);
        document.title = `${data.track.title} | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
      })
      .catch(() => {
        setNotFound(true);
      });
  }, [slug, company.company_name]);

  if (notFound) {
    return (
      <Layout>
        <section className="page-hero">
          <div className="container">
            <h1>Training Track Not Found</h1>
            <p>Please choose from our active IT training programs.</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <Link className="btn btn-primary" to="/training">View All Training Programs</Link>
          </div>
        </section>
      </Layout>
    );
  }

  if (!track) {
    return (
      <Layout>
        <section className="page-hero"><div className="container"><h1>Loading Program...</h1></div></section>
      </Layout>
    );
  }

  const sidebarTracks = allTracks.length ? allTracks : siteTracks;

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/training">Training</Link>
            <span>/</span>
            <span>{track.title}</span>
          </div>
          <span className="eyebrow eyebrow-light">{track.duration}</span>
          <h1>{track.title}</h1>
          {track.quote && <p>“{track.quote}”</p>}
        </div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', marginBottom: '1.25rem' }}>
              <div className="icon-badge" style={{ marginBottom: 0 }}>
                <Icon name={track.icon || 'graduation'} />
              </div>
              <div>
                <span className="eyebrow" style={{ marginBottom: '.15rem' }}>Curriculum &amp; Overview</span>
                <h2 style={{ fontSize: '1.65rem' }}>{track.title}</h2>
              </div>
            </div>

            <div className="tag-row" style={{ marginBottom: '1.25rem' }}>
              <span className="tag">Duration: {track.duration}</span>
              <span className="tag">Eligibility: {track.eligibility}</span>
            </div>

            {(track.paragraphs || []).map((para, idx) => (
              <p key={idx} style={{ fontSize: '1.02rem' }}>{para}</p>
            ))}

            <div className="card" style={{ marginTop: '1.5rem' }}>
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Training Modules Included</h3>
              <ul className="check-list">
                {(track.modules || []).map((m, idx) => (
                  <li key={idx}>
                    <Icon name="check" className="icon-sm" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="sidebar-stack">
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.65rem' }}>Apply for This Track</h3>
              <p style={{ marginBottom: '1rem' }}>Join the upcoming batch with live industry project mentorship.</p>
              <Link className="btn btn-primary btn-block" to={`/reg?track=${encodeURIComponent(track.title)}`}>
                Register Now
              </Link>
            </div>

            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '.9rem' }}>Training Tracks</h3>
              <ul className="sidebar-nav-list">
                {sidebarTracks.map((tr) => (
                  <li key={tr._id || tr.slug}>
                    <Link className={`sidebar-nav-link ${tr.slug === track.slug ? 'active' : ''}`} to={`/tracks/${tr.slug}`}>
                      {tr.title}
                    </Link>
                  </li>
                ))}
                <li><Link className="sidebar-nav-link" to="/training">All Training Programs</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
