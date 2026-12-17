import { Router } from 'express';
import { requireAdmin } from '../middleware/auth.js';
import Contact from '../models/Contact.js';
import TrainingRegistration from '../models/TrainingRegistration.js';
import Service from '../models/Service.js';
import TrainingTrack from '../models/TrainingTrack.js';
import PortfolioProject from '../models/PortfolioProject.js';
import SiteSetting from '../models/SiteSetting.js';
import AdminNotification from '../models/AdminNotification.js';
import { DEFAULT_SETTINGS } from '../utils/seedData.js';

const router = Router();
router.use(requireAdmin);

function toSlug(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function splitLines(val) {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  return String(val || '')
    .split(/\r?\n/)
    .map((v) => v.trim())
    .filter(Boolean);
}

async function getSetting(key) {
  const row = await SiteSetting.findOne({ sectionKey: key });
  const base = DEFAULT_SETTINGS[key] || {};
  return row && row.payload ? { ...base, ...row.payload } : base;
}

// Full Dashboard Bootstrap Payload
router.get('/dashboard', async (_req, res, next) => {
  try {
    const [
      contacts,
      registrations,
      services,
      tracks,
      portfolio,
      notifications,
      company,
      home,
      contactPage,
      about,
      aboutSubpages,
    ] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }),
      TrainingRegistration.find().sort({ createdAt: -1 }),
      Service.find().sort({ sortOrder: 1, _id: 1 }),
      TrainingTrack.find().sort({ sortOrder: 1, _id: 1 }),
      PortfolioProject.find().sort({ sortOrder: 1, _id: -1 }),
      AdminNotification.find().sort({ createdAt: -1 }),
      getSetting('company'),
      getSetting('home'),
      getSetting('contact_page'),
      getSetting('about'),
      getSetting('about_subpages'),
    ]);

    const counts = {
      contacts: contacts.length,
      new_contacts: contacts.filter((c) => c.status === 'new').length,
      registrations: registrations.length,
      pending_regs: registrations.filter((r) => r.status === 'pending').length,
      services: services.length,
      tracks: tracks.length,
      portfolio: portfolio.length,
      unread_notifications: notifications.filter((n) => !n.isRead).length,
    };

    res.json({
      counts,
      contacts,
      registrations,
      services,
      tracks,
      portfolio,
      notifications,
      settings: { company, home, contact_page: contactPage, about, about_subpages: aboutSubpages },
    });
  } catch (err) {
    next(err);
  }
});

// Notifications
router.post('/notifications/read-all', async (_req, res, next) => {
  try {
    await AdminNotification.updateMany({ isRead: false }, { isRead: true });
    res.json({ message: 'All notifications marked as read.' });
  } catch (err) {
    next(err);
  }
});

router.patch('/notifications/:id/read', async (req, res, next) => {
  try {
    await AdminNotification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ message: 'Notification marked as read.' });
  } catch (err) {
    next(err);
  }
});

router.delete('/notifications/clear-read', async (_req, res, next) => {
  try {
    await AdminNotification.deleteMany({ isRead: true });
    res.json({ message: 'Read notifications cleared.' });
  } catch (err) {
    next(err);
  }
});

// Contacts
router.patch('/contacts/:id/status', async (req, res, next) => {
  try {
    const status = String(req.body.status || '');
    if (!['new', 'in_progress', 'resolved'].includes(status)) {
      return res.status(422).json({ message: 'Invalid status.' });
    }
    const contact = await Contact.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ message: 'Contact inquiry status updated.', contact });
  } catch (err) {
    next(err);
  }
});

router.delete('/contacts/:id', async (req, res, next) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contact inquiry deleted.' });
  } catch (err) {
    next(err);
  }
});

// Training Registrations
router.patch('/registrations/:id/status', async (req, res, next) => {
  try {
    const status = String(req.body.status || '');
    if (!['pending', 'approved', 'enrolled'].includes(status)) {
      return res.status(422).json({ message: 'Invalid status.' });
    }
    const registration = await TrainingRegistration.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ message: 'Training registration status updated.', registration });
  } catch (err) {
    next(err);
  }
});

router.delete('/registrations/:id', async (req, res, next) => {
  try {
    await TrainingRegistration.findByIdAndDelete(req.params.id);
    res.json({ message: 'Training registration deleted.' });
  } catch (err) {
    next(err);
  }
});

// Services CRUD
router.post('/services', async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const slug = toSlug(req.body.slug || title);
    if (!title || !slug) return res.status(422).json({ message: 'Title and valid slug are required.' });

    const duplicate = await Service.findOne({ slug });
    if (duplicate) return res.status(422).json({ message: 'Slug already exists.' });

    const service = await Service.create({
      slug,
      title,
      category: String(req.body.category || 'Engineering').trim(),
      icon: String(req.body.icon || 'code').trim(),
      quote: String(req.body.quote || '').trim(),
      short: String(req.body.short || '').trim(),
      paragraphs: splitLines(req.body.paragraphs),
      highlightsTitle: String(req.body.highlightsTitle || 'Key Highlights').trim(),
      highlights: splitLines(req.body.highlights),
      deliverables: splitLines(req.body.deliverables),
      sortOrder: Number(req.body.sortOrder || 0),
      isActive: req.body.isActive !== false,
    });

    res.status(201).json({ message: `Service "${service.title}" created.`, service });
  } catch (err) {
    next(err);
  }
});

router.put('/services/:id', async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const slug = toSlug(req.body.slug || title);
    if (!title || !slug) return res.status(422).json({ message: 'Title and valid slug are required.' });

    const duplicate = await Service.findOne({ slug, _id: { $ne: req.params.id } });
    if (duplicate) return res.status(422).json({ message: 'Slug already used by another service.' });

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      {
        slug,
        title,
        category: String(req.body.category || 'Engineering').trim(),
        icon: String(req.body.icon || 'code').trim(),
        quote: String(req.body.quote || '').trim(),
        short: String(req.body.short || '').trim(),
        paragraphs: splitLines(req.body.paragraphs),
        highlightsTitle: String(req.body.highlightsTitle || 'Key Highlights').trim(),
        highlights: splitLines(req.body.highlights),
        deliverables: splitLines(req.body.deliverables),
        sortOrder: Number(req.body.sortOrder || 0),
        isActive: req.body.isActive !== false,
      },
      { new: true }
    );

    res.json({ message: `Service "${service.title}" updated live!`, service });
  } catch (err) {
    next(err);
  }
});

router.delete('/services/:id', async (req, res, next) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ message: 'Service deleted.' });
  } catch (err) {
    next(err);
  }
});

// Training Tracks CRUD
router.post('/tracks', async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const slug = toSlug(req.body.slug || title);
    if (!title || !slug) return res.status(422).json({ message: 'Title and valid slug are required.' });

    const duplicate = await TrainingTrack.findOne({ slug });
    if (duplicate) return res.status(422).json({ message: 'Track slug already exists.' });

    const track = await TrainingTrack.create({
      slug,
      title,
      icon: String(req.body.icon || 'graduation').trim(),
      duration: String(req.body.duration || '').trim(),
      eligibility: String(req.body.eligibility || '').trim(),
      quote: String(req.body.quote || '').trim(),
      paragraphs: splitLines(req.body.paragraphs),
      modules: splitLines(req.body.modules),
      sortOrder: Number(req.body.sortOrder || 0),
      isActive: req.body.isActive !== false,
    });

    res.status(201).json({ message: `Training track "${track.title}" created.`, track });
  } catch (err) {
    next(err);
  }
});

router.put('/tracks/:id', async (req, res, next) => {
  try {
    const title = String(req.body.title || '').trim();
    const slug = toSlug(req.body.slug || title);
    if (!title || !slug) return res.status(422).json({ message: 'Title and valid slug are required.' });

    const duplicate = await TrainingTrack.findOne({ slug, _id: { $ne: req.params.id } });
    if (duplicate) return res.status(422).json({ message: 'Slug already used by another track.' });

    const track = await TrainingTrack.findByIdAndUpdate(
      req.params.id,
      {
        slug,
        title,
        icon: String(req.body.icon || 'graduation').trim(),
        duration: String(req.body.duration || '').trim(),
        eligibility: String(req.body.eligibility || '').trim(),
        quote: String(req.body.quote || '').trim(),
        paragraphs: splitLines(req.body.paragraphs),
        modules: splitLines(req.body.modules),
        sortOrder: Number(req.body.sortOrder || 0),
        isActive: req.body.isActive !== false,
      },
      { new: true }
    );

    res.json({ message: `Training track "${track.title}" updated live!`, track });
  } catch (err) {
    next(err);
  }
});

router.delete('/tracks/:id', async (req, res, next) => {
  try {
    await TrainingTrack.findByIdAndDelete(req.params.id);
    res.json({ message: 'Training track removed.' });
  } catch (err) {
    next(err);
  }
});

// Portfolio CRUD
router.post('/portfolio', async (req, res, next) => {
  try {
    const tags = Array.isArray(req.body.tags)
      ? req.body.tags
      : String(req.body.tags || '').split(',').map((t) => t.trim()).filter(Boolean);

    const project = await PortfolioProject.create({
      title: String(req.body.title || '').trim(),
      category: req.body.category || 'web',
      categoryLabel: String(req.body.categoryLabel || '').trim(),
      clientName: String(req.body.clientName || '').trim(),
      summary: String(req.body.summary || '').trim(),
      tags,
      bannerVariant: req.body.bannerVariant || '',
      sortOrder: 0,
    });

    res.status(201).json({ message: 'Portfolio project added live!', project });
  } catch (err) {
    next(err);
  }
});

router.put('/portfolio/:id', async (req, res, next) => {
  try {
    const tags = Array.isArray(req.body.tags)
      ? req.body.tags
      : String(req.body.tags || '').split(',').map((t) => t.trim()).filter(Boolean);

    const project = await PortfolioProject.findByIdAndUpdate(
      req.params.id,
      {
        title: String(req.body.title || '').trim(),
        category: req.body.category || 'web',
        categoryLabel: String(req.body.categoryLabel || '').trim(),
        clientName: String(req.body.clientName || '').trim(),
        summary: String(req.body.summary || '').trim(),
        tags,
        bannerVariant: req.body.bannerVariant || '',
      },
      { new: true }
    );

    res.json({ message: 'Portfolio project updated live!', project });
  } catch (err) {
    next(err);
  }
});

router.delete('/portfolio/:id', async (req, res, next) => {
  try {
    await PortfolioProject.findByIdAndDelete(req.params.id);
    res.json({ message: 'Portfolio project removed.' });
  } catch (err) {
    next(err);
  }
});

// About & Subpages Update
router.put('/about', async (req, res, next) => {
  try {
    const aboutPayload = {
      hero_title: String(req.body.hero_title || '').trim(),
      hero_subtitle: String(req.body.hero_subtitle || '').trim(),
      eyebrow: String(req.body.eyebrow || '').trim(),
      main_heading: String(req.body.main_heading || '').trim(),
      paragraph_1: String(req.body.paragraph_1 || '').trim(),
      paragraph_2: String(req.body.paragraph_2 || '').trim(),
      paragraph_3: String(req.body.paragraph_3 || '').trim(),
      highlights_heading: String(req.body.highlights_heading || 'What Sets Fidaato Apart').trim(),
      highlights: splitLines(req.body.highlights),
    };

    const subpagesPayload = {
      method_subtitle: String(req.body.method_subtitle || '').trim(),
      method_heading: String(req.body.method_heading || '').trim(),
      method_p1: String(req.body.method_p1 || '').trim(),
      method_p2: String(req.body.method_p2 || '').trim(),
      vision_subtitle: String(req.body.vision_subtitle || '').trim(),
      vision_heading: String(req.body.vision_heading || '').trim(),
      team_subtitle: String(req.body.team_subtitle || '').trim(),
      team_heading: String(req.body.team_heading || '').trim(),
      team_intro: String(req.body.team_intro || '').trim(),
    };

    await Promise.all([
      SiteSetting.findOneAndUpdate({ sectionKey: 'about' }, { payload: aboutPayload }, { upsert: true, new: true }),
      SiteSetting.findOneAndUpdate({ sectionKey: 'about_subpages' }, { payload: subpagesPayload }, { upsert: true, new: true }),
    ]);

    res.json({ message: 'About Us & subpages updated live in MongoDB!' });
  } catch (err) {
    next(err);
  }
});

// Company, Home & Contact Settings Update
router.put('/settings', async (req, res, next) => {
  try {
    const existingCompany = await getSetting('company');
    const existingHome = await getSetting('home');

    const companyPayload = {
      ...existingCompany,
      ...req.body.company,
    };
    const homePayload = {
      ...existingHome,
      ...req.body.home,
      spotlight_points: splitLines(req.body.home?.spotlight_points),
    };
    const contactPagePayload = req.body.contact_page || {};

    await Promise.all([
      SiteSetting.findOneAndUpdate({ sectionKey: 'company' }, { payload: companyPayload }, { upsert: true }),
      SiteSetting.findOneAndUpdate({ sectionKey: 'home' }, { payload: homePayload }, { upsert: true }),
      SiteSetting.findOneAndUpdate({ sectionKey: 'contact_page' }, { payload: contactPagePayload }, { upsert: true }),
    ]);

    res.json({ message: 'Home, Contact, Offices & Notification settings updated live!' });
  } catch (err) {
    next(err);
  }
});

export default router;
