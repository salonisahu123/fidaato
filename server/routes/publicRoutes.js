import { Router } from 'express';
import Service from '../models/Service.js';
import TrainingTrack from '../models/TrainingTrack.js';
import PortfolioProject from '../models/PortfolioProject.js';
import SiteSetting from '../models/SiteSetting.js';
import Contact from '../models/Contact.js';
import TrainingRegistration from '../models/TrainingRegistration.js';
import AdminNotification from '../models/AdminNotification.js';
import { DEFAULT_SETTINGS } from '../utils/seedData.js';
import { sendLeadAlert } from '../utils/mailer.js';

const router = Router();

async function getSetting(key) {
  const row = await SiteSetting.findOne({ sectionKey: key });
  const base = DEFAULT_SETTINGS[key] || {};
  return row && row.payload ? { ...base, ...row.payload } : base;
}

// Global site shell data (Header, Footer, Offices, Services nav, Tracks nav)
router.get('/site', async (_req, res, next) => {
  try {
    const [company, services, tracks] = await Promise.all([
      getSetting('company'),
      Service.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 }),
      TrainingTrack.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 }),
    ]);

    res.json({ company, services, tracks });
  } catch (err) {
    next(err);
  }
});

router.get('/home', async (_req, res, next) => {
  try {
    const [home, services, portfolio] = await Promise.all([
      getSetting('home'),
      Service.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 }),
      PortfolioProject.find().sort({ sortOrder: 1, _id: -1 }).limit(3),
    ]);

    res.json({ home, services, portfolio });
  } catch (err) {
    next(err);
  }
});

router.get('/about', async (_req, res, next) => {
  try {
    const [about, subpages, company, serviceCount, portfolioCount] = await Promise.all([
      getSetting('about'),
      getSetting('about_subpages'),
      getSetting('company'),
      Service.countDocuments({ isActive: true }),
      PortfolioProject.countDocuments(),
    ]);

    res.json({
      about,
      subpages,
      counts: {
        services: serviceCount,
        portfolio: portfolioCount,
        offices: (company.offices || []).length,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/services', async (_req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 });
    res.json({ services });
  } catch (err) {
    next(err);
  }
});

router.get('/services/:slug', async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 });
    const service = services.find((s) => s.slug === req.params.slug);
    if (!service) {
      return res.status(404).json({ message: 'Service not found.' });
    }
    const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
    res.json({ service, services, related });
  } catch (err) {
    next(err);
  }
});

router.get('/portfolio', async (_req, res, next) => {
  try {
    const portfolio = await PortfolioProject.find().sort({ sortOrder: 1, _id: -1 });
    res.json({ portfolio });
  } catch (err) {
    next(err);
  }
});

router.get('/training', async (_req, res, next) => {
  try {
    const tracks = await TrainingTrack.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 });
    res.json({ tracks });
  } catch (err) {
    next(err);
  }
});

router.get('/tracks/:slug', async (req, res, next) => {
  try {
    const tracks = await TrainingTrack.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 });
    const track = tracks.find((t) => t.slug === req.params.slug);
    if (!track) {
      return res.status(404).json({ message: 'Training track not found.' });
    }
    res.json({ track, tracks });
  } catch (err) {
    next(err);
  }
});

router.get('/contact-page', async (_req, res, next) => {
  try {
    const [contactPage, services] = await Promise.all([
      getSetting('contact_page'),
      Service.find({ isActive: true }).sort({ sortOrder: 1, _id: 1 }).select('title slug'),
    ]);
    res.json({ contactPage, services });
  } catch (err) {
    next(err);
  }
});

router.post('/contact', async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim();
    const mobile = String(req.body.mobile || '').replace(/\s+/g, '');
    const service = String(req.body.service || '').trim();
    const subject = String(req.body.subject || '').trim();
    const message = String(req.body.message || '').trim();

    const errors = [];
    if (name.length < 2) errors.push('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
    if (!/^[0-9+\-]{10,15}$/.test(mobile)) errors.push('Please enter a valid 10-digit mobile number.');
    if (!subject) errors.push('Please enter a subject.');
    if (message.length < 10) errors.push('Message must be at least 10 characters.');

    if (errors.length > 0) {
      return res.status(422).json({ message: errors[0], errors });
    }

    const contact = await Contact.create({
      name,
      email,
      mobile,
      service,
      subject,
      message,
      status: 'new',
      ipAddress: req.ip || 'unknown',
    });

    await AdminNotification.create({
      type: 'contact',
      title: `New Contact Inquiry: ${contact.name}`,
      message: `${contact.subject} (${contact.service || 'General'})`,
      link: '/admin/dashboard?tab=contacts',
      isRead: false,
    });

    const company = await getSetting('company');
    const notifyEmail = company.notification_email || company.email_primary || 'info@fidaato.in';
    await sendLeadAlert({
      to: notifyEmail,
      subject: `New Contact Inquiry from ${contact.name}`,
      heading: 'New Website Contact Inquiry',
      details: {
        Name: contact.name,
        Email: contact.email,
        Mobile: contact.mobile,
        Service: contact.service || 'Not specified',
        Subject: contact.subject,
        Message: contact.message,
      },
    });

    res.status(201).json({
      message: `Thank you, ${contact.name}! Your inquiry has been received by Fidaato Software Solution.`,
      contact,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/registrations', async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const college = String(req.body.college || '').trim();
    const course = String(req.body.course || '').trim();
    const branch = String(req.body.branch || '').trim();
    const semester = String(req.body.semester || '').trim();
    const track = String(req.body.track || '').trim();
    const email = String(req.body.email || '').trim();
    const mobile = String(req.body.mobile || '').replace(/\s+/g, '');
    const notes = String(req.body.notes || '').trim();

    const errors = [];
    if (name.length < 2) errors.push('Student full name is required.');
    if (!college) errors.push('College / Institute name is required.');
    if (!course) errors.push('Course is required.');
    if (!branch) errors.push('Branch is required.');
    if (!semester) errors.push('Semester / Year is required.');
    if (!track) errors.push('Please select a training track.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
    if (!/^[0-9]{10}$/.test(mobile)) errors.push('Please enter a valid 10-digit mobile number.');

    if (errors.length > 0) {
      return res.status(422).json({ message: errors[0], errors });
    }

    const reg = await TrainingRegistration.create({
      name,
      college,
      course,
      branch,
      semester,
      track,
      email,
      mobile,
      notes,
      status: 'pending',
      ipAddress: req.ip || 'unknown',
    });

    await AdminNotification.create({
      type: 'training',
      title: `New Student Registration: ${reg.name}`,
      message: `${reg.track} — ${reg.college} (${reg.course})`,
      link: '/admin/dashboard?tab=training',
      isRead: false,
    });

    const company = await getSetting('company');
    const notifyEmail = company.notification_email || company.email_primary || 'info@fidaato.in';
    await sendLeadAlert({
      to: notifyEmail,
      subject: `New Training Registration: ${reg.name}`,
      heading: 'New Student Training Registration',
      details: {
        Name: reg.name,
        College: reg.college,
        'Course / Branch': `${reg.course} / ${reg.branch}`,
        Semester: reg.semester,
        Track: reg.track,
        Email: reg.email,
        Mobile: reg.mobile,
        Notes: reg.notes || '-',
      },
    });

    res.status(201).json({
      message: `Registration recorded for ${reg.name} (${reg.track}). Our training coordinator will contact you shortly.`,
      registration: reg,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
