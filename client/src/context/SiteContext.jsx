import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';

const FALLBACK_SITE = {
  company_name: 'Fidaato Infotech Pvt. Ltd.',
  brand_short: 'Fidaato',
  description:
    'Fidaato Infotech Pvt. Ltd. delivers custom web design, web & enterprise software development, SEO, digital marketing, outsourcing, and live-project IT training across India.',
  phone_landline: '0755-4001717',
  phone_mobile: '+91 90744 21223',
  email_primary: 'info@fidaato.in',
  email_bangalore: 'bangalore@fidaato.in',
  topbar_badge_text: 'Training Registration Open',
  social: { facebook: 'https://www.facebook.com/fidaatosoftwaresolution', twitter: '#', linkedin: '#', youtube: '#' },
  offices: [
    { city: 'Bhopal (Head Office)', address: 'Indrapuri, BHEL, Bhopal (M.P.), India', phone: '0755-4001717 / +91 90744 21223', email: 'info@fidaato.in' },
    { city: 'Bengaluru Branch', address: '25th Cross, Kaggadasapura, CV Raman Nagar, Bengaluru - 560093 (Karnataka)', phone: '+91 90744 21223', email: 'bangalore@fidaato.in' },
  ],
  stats: [
    { value: '14+', label: 'Core IT & Digital Services' },
    { value: '250+', label: 'Web & Software Deliveries' },
    { value: '2', label: 'Delivery Hubs (Bhopal & Bengaluru)' },
    { value: '100%', label: 'SEO-First & Responsive Architecture' },
  ],
  cta_eyebrow: 'Start Your Digital Transformation',
  cta_heading: 'Ready to build a faster, smarter web or software solution?',
  cta_text:
    "Talk with Fidaato Infotech's engineering and design team in Bhopal or Bengaluru for custom websites, ERP/CRM systems, SEO, or IT training.",
};

const SiteContext = createContext({
  company: FALLBACK_SITE,
  services: [],
  tracks: [],
  loading: true,
  refreshSite: async () => {},
});

export function SiteProvider({ children }) {
  const [company, setCompany] = useState(FALLBACK_SITE);
  const [services, setServices] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshSite = useCallback(async () => {
    try {
      const data = await apiRequest('/site');
      if (data.company) setCompany({ ...FALLBACK_SITE, ...data.company });
      if (Array.isArray(data.services)) setServices(data.services);
      if (Array.isArray(data.tracks)) setTracks(data.tracks);
    } catch {
      // Keep fallback state if server is temporarily offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSite();
  }, [refreshSite]);

  return (
    <SiteContext.Provider value={{ company, services, tracks, loading, refreshSite }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
