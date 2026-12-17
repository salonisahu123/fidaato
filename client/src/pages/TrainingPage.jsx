import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import Icon from '../components/Icon';
import Layout from '../components/Layout';

export default function TrainingPage() {
  const { company, tracks: siteTracks } = useSite();
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    document.title = `IT Training Programs | ${company.company_name || 'Fidaato Infotech Pvt. Ltd.'}`;
  }, [company.company_name]);

  useEffect(() => {
    apiRequest('/training')
      .then((data) => {
        if (Array.isArray(data.tracks)) setTracks(data.tracks);
      })
      .catch(() => {});
  }, []);

  const list = tracks.length ? tracks : siteTracks;

  return (
    <Layout>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Training</span>
          </div>
          <h1>Major &amp; Minor Industrial IT Training</h1>
          <p>Live-project mentorship for B.E., B.Tech, MCA, BCA, and IT graduates in Bhopal and Bengaluru.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head centered">
            <span className="eyebrow">Specialized Tracks</span>
            <h2>Hands-On Industry Training Programs</h2>
            <p>Each curriculum is led by practicing Fidaato developers and SEO engineers with real project deliverables.</p>
          </div>

          <div className="grid-3">
            {list.map((tr) => (
              <div className="card card-hover" key={tr._id || tr.slug} style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="icon-badge"><Icon name={tr.icon || 'graduation'} /></div>
                <span className="tag" style={{ marginBottom: '.7rem', alignSelf: 'flex-start' }}>{tr.duration}</span>
                <h3 className="card-title">{tr.title}</h3>
                <p style={{ fontSize: '.9rem', marginBottom: '.9rem' }}><strong>Eligibility:</strong> {tr.eligibility}</p>
                <p style={{ marginBottom: '1rem' }}>{(tr.paragraphs || [])[0] || tr.quote}</p>
                <ul className="check-list" style={{ marginBottom: '1.35rem', flex: 1 }}>
                  {(tr.modules || []).slice(0, 4).map((m, idx) => (
                    <li key={idx}>
                      <Icon name="check" className="icon-sm" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: '.65rem', flexWrap: 'wrap' }}>
                  <Link className="btn btn-outline btn-sm" to={`/tracks/${tr.slug}`}>Curriculum</Link>
                  <Link className="btn btn-primary btn-sm" to={`/reg?track=${encodeURIComponent(tr.title)}`}>Enroll Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <span className="eyebrow eyebrow-light">Admissions Open</span>
            <h2>Start Your Live-Project Training Batch</h2>
            <p>Reserve your seat online in under a minute—our training coordinator will follow up with batch schedules.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-white" to="/reg">Register Online Now</Link>
            <Link className="btn btn-outline-light" to="/contact">Have Questions?</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
