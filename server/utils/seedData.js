import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Service from '../models/Service.js';
import TrainingTrack from '../models/TrainingTrack.js';
import PortfolioProject from '../models/PortfolioProject.js';
import SiteSetting from '../models/SiteSetting.js';
import AdminNotification from '../models/AdminNotification.js';

export const DEFAULT_SETTINGS = {
  company: {
    company_name: 'Fidaato Infotech Pvt. Ltd.',
    brand_short: 'Fidaato',
    brand_alt: 'Fidaato Software Solution',
    tagline: 'Web Development • Software Solutions • SEO • IT Training • Outsourcing',
    description:
      'Fidaato Infotech Pvt. Ltd. (Fidaato Software Solution) is a premier IT solution provider in India delivering custom web design, web & software development, ERP/CRM systems, SEO, digital marketing, and industry-ready IT training.',
    phone_landline: '0755-4001717',
    phone_mobile: '+91 90744 21223',
    email_primary: 'info@fidaato.in',
    email_bangalore: 'bangalore@fidaato.in',
    notification_email: 'info@fidaato.in',
    topbar_badge_text: 'Training Registration Open',
    social: {
      facebook: 'https://www.facebook.com/fidaatosoftwaresolution',
      twitter: '#',
      linkedin: '#',
      youtube: '#',
    },
    offices: [
      {
        city: 'Bhopal (Head Office)',
        address: 'Indrapuri, BHEL, Bhopal (M.P.), India',
        phone: '0755-4001717 / +91 90744 21223',
        email: 'info@fidaato.in',
      },
      {
        city: 'Bengaluru Branch',
        address: '25th Cross, Kaggadasapura, CV Raman Nagar, Bengaluru - 560093 (Karnataka)',
        phone: '+91 90744 21223',
        email: 'bangalore@fidaato.in',
      },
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
  },
  home: {
    hero_eyebrow: 'Fidaato Infotech Pvt. Ltd. • Bhopal & Bengaluru',
    hero_title: 'Modern Web Design, Custom Software & Scalable IT Solutions',
    hero_lead:
      'At Fidaato, innovation is a way of life. From SEO-first website designing and custom MERN / full-stack portals to enterprise ERP/CRM software and live-project IT training, we help businesses and learners lead in the digital economy.',
    welcome_eyebrow: 'Welcome To Fidaato',
    welcome_heading: 'Technology as an Extension of Human Intellect',
    welcome_p1:
      'Fidaato Infotech Pvt. Ltd. (Fidaato Software Solution) is one of India’s premier IT solution and training providers, serving clients from our offices in Bhopal (M.P.) and Bengaluru (Karnataka).',
    welcome_p2:
      'We cater to the complete spectrum of corporate digital requirements—from concept creation, custom web designing, and domain hosting to enterprise software development, Search Engine Optimization (SEO), and offshore outsourcing.',
    welcome_p3:
      'Beyond solving technical challenges for startups and enterprises, our specialized training division mentors engineering and IT students through live industry projects.',
    spotlight_heading: 'Why Businesses Choose Fidaato Web Designing',
    spotlight_points: [
      'Fast loading with clean semantic HTML5 & CSS3',
      'Responsive experience across mobile, tablet & desktop',
      'Intuitive navigation & visitor-intent structure',
      'Built-in SEO best practices for higher rankings',
      'Custom CMS & E-Commerce readiness',
    ],
    process_steps: [
      { step: '01 / Discovery', title: 'Requirement & Intent', text: 'We analyze your business goals, target audience, visitor intent, and technical requirements before designing.' },
      { step: '02 / Architecture', title: 'UI/UX & System Blueprint', text: 'Clean wireframes, responsive layouts, and modular MongoDB + Node.js architecture tailored to scale.' },
      { step: '03 / Engineering', title: 'React, API & QA Testing', text: 'Standards-compliant development with cross-browser, resolution, speed, and security verification.' },
      { step: '04 / Growth', title: 'Launch, SEO & Support', text: 'Smooth cloud deployment, search engine optimization, staff handover, and long-term maintenance.' },
    ],
  },
  contact_page: {
    hero_title: 'Contact Information',
    hero_subtitle: 'We would love to hear about your project requirements and how Fidaato Software Solution can help you grow.',
    form_eyebrow: 'Quick Contact Form',
    form_heading: 'Send Us a Message',
    form_intro: 'Fill out the form below for project quotes, custom web designing, ERP/CRM demos, or outsourcing inquiries.',
    map_embed_url: 'https://maps.google.co.in/maps?q=Fidaato+Software+Indrapuri+Bhopal&t=&z=14&ie=UTF8&iwloc=&output=embed',
  },
  about: {
    hero_title: 'About Fidaato Infotech Pvt. Ltd.',
    hero_subtitle: 'Taking pride in every milestone—working steadily toward becoming India’s most trusted web, software, and IT outsourcing partner.',
    eyebrow: 'Company Profile',
    main_heading: 'Recognized Web, Software & Training Solutions in India',
    paragraph_1:
      'Fidaato Infotech Pvt. Ltd. (Fidaato Software Solution) is one of the most established and recognized web and software solution providers operating from Bhopal (Madhya Pradesh) and Bengaluru (Karnataka). With steady year-by-year growth, Fidaato takes pride in every project delivered—small or enterprise-scale.',
    paragraph_2:
      'The factors driving our organic growth are straightforward: the deep commitment of every Fidaato team member and the lasting trust placed in us by our clients. Over the years, we have evolved across infrastructure, engineering talent, domain capabilities, market reach, and brand strength—funded entirely through our own operations.',
    paragraph_3:
      'Today, large volumes of web design, web development, search engine optimization, and custom software work are entrusted to Indian teams by domestic and overseas clients. Fidaato is actively expanding its delivery capabilities to serve bigger markets with reliable, transparent, and scalable business models.',
    highlights_heading: 'What Sets Fidaato Apart',
    highlights: [
      'Full-spectrum services: Web Design, Web/Software Dev, ERP/CRM, SEO & Hosting',
      'Dual presence in Bhopal (Indrapuri, BHEL) and Bengaluru (CV Raman Nagar)',
      'Creative design paired with search-engine-optimized engineering',
      'Dedicated IT learning division building job-ready developers & SEO professionals',
    ],
  },
  about_subpages: {
    method_subtitle: 'Working incessantly to leverage disciplined engineering and client trust into scalable, high-impact digital solutions.',
    method_heading: 'How Fidaato Plans, Engineers & Delivers',
    method_p1:
      'Fidaato Software Solution has achieved steady year-on-year growth through the commitment of every team member and the enduring confidence placed in us by our clients.',
    method_p2:
      'Every aspect of our business—infrastructure, engineering talent, domain expertise, and quality processes—has evolved organically. We apply modular, structured workflows to transform business requirements into fast, maintainable web and software products.',
    vision_subtitle: 'Delivering quality IT solutions backed by unbeatable customer service—acting as authentic technology partners for businesses everywhere.',
    vision_heading: 'Building Future-Proof Technology Without Boundaries',
    team_subtitle: 'Designers, programmers, database administrators, and SEO engineers selected through rigorous technical evaluation.',
    team_heading: 'Handpicked Talent Committed to Technical Excellence',
    team_intro:
      'Team Fidaato brings together experienced UI/UX designers, full-stack web developers, software engineers, and database administrators selected after thorough technical testing and evaluation.',
  },
};

const SEED_SERVICES = [
  {
    slug: 'webdesign',
    title: 'Web Designing',
    quote: 'Great design does not come from great processes; it comes from great designers.',
    icon: 'layout',
    category: 'Design & Web',
    short: 'Search-engine-friendly, fast-loading, responsive custom website design tailored to your brand and business goals.',
    paragraphs: [
      'Fidaato Software Solution is one of the premier I.T. solution providers in India, delivering professional, search-engine-friendly websites built around clarity, usability, and speed.',
      'We design and craft websites with SEO concepts built in from day one. Every interface is structured for effortless navigation, fast page loading, clean semantic HTML5/CSS3 styling, and responsive viewing across desktop, tablet, and mobile devices.',
      'From custom corporate website templates and theme-based visual systems to complex E-Commerce storefronts and tailor-made CMS designs, Fidaato manages the complete lifecycle from planning and wireframing to testing and launch.',
    ],
    highlightsTitle: 'Vital Factors of Our Web Design & Development',
    highlights: [
      'Fast-loading pages with lightweight, clean code',
      'Easy to understand and intuitive user navigation',
      'Mobile-first responsive CSS3 & modern UI layouts',
      'Search-engine-friendly structure covering core SEO factors',
      'Custom website templates tailored to your brand identity',
      'E-Commerce & CMS-ready interfaces for easy updates',
    ],
    deliverables: [
      'Custom UI/UX Layout & Brand Alignment',
      'Responsive Mobile & Desktop Views',
      'SEO-Friendly Markup & Meta Architecture',
      'Clean Theme-Based Visual Assets',
      'Cross-Browser Compatibility Testing',
    ],
    sortOrder: 1,
  },
  {
    slug: 'webdevelop',
    title: 'Web Development',
    quote: 'Designing is about user experience; this front end is a fairly thin layer on top of solid development.',
    icon: 'code',
    category: 'Design & Web',
    short: 'Full-stack custom web portals, interactive web applications, e-commerce systems, and scalable MERN/API architectures.',
    paragraphs: [
      'A website that combines thorough analysis, strategic planning, creativity, and reliable functionality dramatically strengthens your online presence and improves Return on Investment (ROI).',
      'Before writing a single line of code, our team evaluates the purpose of your website, the nature of your products or services, your target visitors and their intent, and the optimal information architecture and navigation flow.',
      'At Fidaato, our developers build interactive, fast-loading, browser- and resolution-compatible web platforms—including dynamic portals, contact & inquiry workflows, blogs, shopping carts, and custom REST API integrations.',
    ],
    highlightsTitle: 'Our Web Development Considerations',
    highlights: [
      'Purpose-driven architecture aligned to visitor intent',
      'Clean, minimal, standards-compliant React/Node/PHP code',
      'Proper navigation mapping and feature highlighting',
      'Cross-browser and multi-resolution compatibility',
      'Fast loading speeds for smooth online transactions',
      'Interactive modules: portals, carts, forms, and CMS',
    ],
    deliverables: [
      'Requirement & Visitor-Intent Analysis',
      'Custom Full-Stack Application Backend',
      'Database Design & Secure API Processing',
      'Performance Optimization & QA Testing',
      'Deployment & Ongoing Technical Support',
    ],
    sortOrder: 2,
  },
  {
    slug: 'softdevelop',
    title: 'Software Development',
    quote: "Fidaato's custom software development services are built to empower businesses and industries.",
    icon: 'cpu',
    category: 'Engineering',
    short: 'Custom desktop, web-based, and enterprise software solutions engineered for accuracy, security, and scalability.',
    paragraphs: [
      'Based on your operational requirements and budget, Fidaato engineers the optimal software solution—from intuitive GUI applications to sophisticated enterprise engines and multi-module software platforms.',
      'We follow a disciplined engineering lifecycle using proven, industry-standard technologies that balance technical excellence with cost-effectiveness.',
      'Our capabilities cover custom business solutions, database migration, application modernization, accounting & inventory tools, collaborative commerce, QA testing, and technical consulting.',
    ],
    highlightsTitle: 'Principal Directions of Our Software Engineering',
    highlights: [
      'Optimal technology research and stack selection',
      'Data domain research and detailed technical specifications',
      'Rapid prototypes and interactive demo versions',
      'System architecture planning and module interaction protocols',
      'Modular implementation, coding, and rigorous QA testing',
      'Complete project & end-user documentation plus post-launch support',
    ],
    deliverables: [
      'Custom Business & Industrial Software',
      'Database Architecture & Migration Services',
      'Automated Billing, Accounting & Inventory Tools',
      'Quality Assurance & Testing Suites',
      'User Manuals & Long-Term Maintenance',
    ],
    sortOrder: 3,
  },
  {
    slug: 'seo',
    title: 'Search Engine Optimization (SEO)',
    quote: 'Thousands of web pages compete in your market—how will your site stand out and rank?',
    icon: 'search',
    category: 'Growth & Marketing',
    short: 'Technical, on-page, and off-page SEO strategies designed to boost organic rankings and capture high-intent traffic.',
    paragraphs: [
      'Millions of websites compete across every industry, with thousands more launched daily. Since over 80% of online visitors rely on search engines to discover products and services, ranking on the first pages for relevant keywords is essential.',
      'If your website is not structured according to search engine criteria, valuable time, budget, and potential customer inquiries are lost to competitors.',
      'At Fidaato, our SEO specialists optimize site architecture, metadata, page performance, keyword targeting, and search visibility so your business attracts qualified visitors and consistent leads.',
    ],
    highlightsTitle: 'How Fidaato Improves Your Search Rankings',
    highlights: [
      'Comprehensive keyword research aligned with buyer intent',
      'Search-engine-friendly URL, heading, and schema structure',
      'On-page optimization for titles, meta tags, and content',
      'Technical crawlability, speed, and mobile usability tuning',
      'Local SEO optimization for Bhopal, MP, and pan-India reach',
      'Continuous ranking, traffic, and conversion monitoring',
    ],
    deliverables: [
      'Full Website SEO Audit Report',
      'Keyword Strategy & Competitor Mapping',
      'On-Page & Technical SEO Implementation',
      'Monthly Visibility & Traffic Insights',
    ],
    sortOrder: 4,
  },
  {
    slug: 'onlinemarket',
    title: 'Online Marketing',
    quote: 'Online marketing connects your brand with customers across every stage of their digital journey.',
    icon: 'megaphone',
    category: 'Growth & Marketing',
    short: 'Integrated digital marketing campaigns spanning search marketing, social media, email, and brand promotion.',
    paragraphs: [
      'Internet marketing—also known as digital marketing, web marketing, or e-marketing—promotes your products and services across search engines, social platforms, email, and mobile channels.',
      'Our digital marketing programs tie together creative messaging and technical analytics—spanning design, landing page optimization, search advertising, and lead-nurturing workflows.',
      'We align campaigns with every stage of the customer engagement cycle using search engine marketing (SEM), SEO, targeted email campaigns, and social brand building.',
    ],
    highlightsTitle: 'Channels & Capabilities',
    highlights: [
      'Search Engine Marketing (SEM) & paid campaign management',
      'Social media promotion and audience growth',
      'Targeted email marketing & customer retention',
      'Conversion-focused landing pages and tracking',
      'E-branding and pan-India digital outreach',
    ],
    deliverables: [
      'Multi-Channel Campaign Strategy',
      'Ad Copy & Creative Campaign Assets',
      'Lead Capture & Analytics Setup',
      'Campaign ROI Reporting',
    ],
    sortOrder: 5,
  },
  {
    slug: 'erpcrm',
    title: 'ERP, CRM, MIS & CMS Solutions',
    quote: 'Internally engineered enterprise platforms built for complete control, flexibility, and operational clarity.',
    icon: 'database',
    category: 'Engineering',
    short: 'Real-time web-based ERP, CRM, Management Information Systems (MIS), and custom Content Management Systems (CMS).',
    paragraphs: [
      'Fidaato develops custom ERP, CRM, MIS, and CMS platforms engineered from the ground up so your organization maintains complete control over every workflow, permission, and feature.',
      'Unlike rigid off-the-shelf software, our web-based enterprise tools adapt to your exact billing, inventory, HR, customer pipeline, and reporting processes.',
      'Whether you manage multi-branch operations, educational institutions, manufacturing supply chains, or service teams, our systems centralize data in real time.',
    ],
    highlightsTitle: 'Core Enterprise Modules',
    highlights: [
      'Real-time Web-Based ERP for finance, inventory & procurement',
      'CRM pipelines for leads, follow-ups, quotes & customer support',
      'Executive MIS dashboards for instant operational reporting',
      'Custom CMS with role-based access and full feature control',
      'Multi-user permissions, audit trails, and exportable reports',
    ],
    deliverables: [
      'Workflow Mapping & Modular System Design',
      'Role-Based Web Dashboard & Admin Panel',
      'Custom Reports & Data Export',
      'Staff Onboarding & Support',
    ],
    sortOrder: 6,
  },
  {
    slug: 'rfid',
    title: 'RFID & Biometric Solutions',
    quote: 'Enabling automated, contactless identification and real-time asset or attendance tracking.',
    icon: 'radio',
    category: 'Enterprise Hardware & IT',
    short: 'RFID tag-and-reader integration and biometric attendance systems for campuses, warehouses, and enterprises.',
    paragraphs: [
      'Radio-Frequency Identification (RFID) uses radio waves to transfer identification data from an electronic tag or label attached to an object or card through an RFID reader for fast, accurate tracking.',
      'Many passive RFID tags operate without internal batteries, drawing power from the reader signal while supporting rapid bulk reading beyond direct line-of-sight.',
      'Fidaato integrates RFID readers, smart cards, and biometric attendance machines with custom software dashboards for schools, colleges, offices, libraries, and logistics facilities.',
    ],
    highlightsTitle: 'RFID & Automation Capabilities',
    highlights: [
      'Contactless student & employee smart-card attendance',
      'Asset, inventory, and library book tracking workflows',
      'Bulk-reading support with anti-collision tag handling',
      'Seamless software sync with MIS, payroll, and SMS alerts',
    ],
    deliverables: [
      'Hardware-Software Integration Architecture',
      'Real-Time Attendance & Tracking Portal',
      'Automated Reporting & Alerts',
    ],
    sortOrder: 7,
  },
  {
    slug: 'animation',
    title: '2D & 3D Animation',
    quote: 'Animation can explain whatever the mind can conceive—turning complex ideas into memorable visuals.',
    icon: 'film',
    category: 'Design & Web',
    short: 'Creative 2D/3D animation, motion graphics, product explainers, and multimedia presentations for brands.',
    paragraphs: [
      'Animation brings still concepts and products to life through carefully crafted sequences of 2D or 3D artwork and motion design.',
      'Across advertisements, corporate presentations, digital media, education, medical visualization, and engineering walkthroughs, visual storytelling communicates faster than plain text.',
      'Fidaato creates modern HTML5/SVG motion graphics, explainer videos, interactive product demos, and branded multimedia presentations tailored for today’s browsers and social platforms.',
    ],
    highlightsTitle: 'What We Create',
    highlights: [
      'Corporate explainer animations and product walkthroughs',
      '2D motion graphics for websites and social campaigns',
      '3D visualization and architectural/engineering demos',
      'Interactive web animations using modern CSS/JS/SVG (plugin-free)',
    ],
    deliverables: [
      'Storyboard & Concept Scripting',
      '2D / 3D Visual Production',
      'Web-Optimized Video & Motion Assets',
    ],
    sortOrder: 8,
  },
  {
    slug: 'hosting',
    title: 'Web Hosting',
    quote: 'Reliable, high-uptime hosting infrastructure tailored to your website traffic and application stack.',
    icon: 'server',
    category: 'Infrastructure',
    short: 'Fast, secure cloud & shared hosting plans with SSL, business email, and managed server support.',
    paragraphs: [
      'Choosing the right web hosting environment is critical for website speed, uptime, email deliverability, and data security.',
      'Fidaato guides businesses through selecting and configuring the right hosting tier—from lightweight corporate sites to high-traffic Node.js, React, and PHP portals.',
      'Our managed hosting packages include SSL certificates, regular backups, business email accounts, and responsive technical assistance.',
    ],
    highlightsTitle: 'Hosting Features',
    highlights: [
      'High-uptime SSD hosting for Node.js, React, PHP & custom portals',
      'Free SSL/HTTPS setup and security hardening',
      'Custom business email accounts (@yourdomain)',
      'Scheduled backups and migration assistance',
    ],
    deliverables: [
      'Server Provisioning & DNS Setup',
      'SSL Configuration & Security Hardening',
      'Ongoing Uptime Monitoring & Support',
    ],
    sortOrder: 9,
  },
  {
    slug: 'domainregistration',
    title: 'Domain Registration',
    quote: 'Your domain name is the digital address and identity of your brand on the global web.',
    icon: 'globe',
    category: 'Infrastructure',
    short: 'Domain search, registration, DNS management, and renewal protection for .in, .com, .org, and global extensions.',
    paragraphs: [
      'Securing the right domain name is the first step toward building a credible online brand. We help companies choose memorable, brand-aligned domains across `.in`, `.co.in`, `.com`, `.org`, `.net`, and industry extensions.',
      'Fidaato handles complete domain registration, DNS record configuration, domain locking, and timely renewal management so your digital assets remain safe and uninterrupted.',
    ],
    highlightsTitle: 'Domain Services Included',
    highlights: [
      'Availability research for brand-matched domain names',
      'Full DNS management (A, CNAME, MX, TXT, SPF/DKIM)',
      'Transfer lock and WHOIS privacy guidance',
      'Centralized renewal tracking and support',
    ],
    deliverables: [
      'Domain Registration & Ownership Setup',
      'DNS & Email Routing Configuration',
      'Renewal & Transfer Management',
    ],
    sortOrder: 10,
  },
  {
    slug: 'outsourcing',
    title: 'IT Outsourcing',
    quote: 'Organizations increasingly rely on strategic outsourcing to scale faster and focus on core competencies.',
    icon: 'users',
    category: 'Enterprise Hardware & IT',
    short: 'Dedicated offshore web design, software engineering, and SEO teams for agencies and global businesses.',
    paragraphs: [
      'IT outsourcing enables organizations to delegate specialized engineering, web design, QA, and digital marketing functions to a trusted external partner—mitigating local skill shortages and reducing operational overhead.',
      'Fidaato partners with domestic enterprises and international agencies seeking reliable offshore delivery from our Bhopal and Bengaluru talent hubs.',
      'Whether you need project-based execution or dedicated extended developers, our transparent communication and structured milestones keep delivery predictable.',
    ],
    highlightsTitle: 'Why Outsource with Fidaato',
    highlights: [
      'Access to experienced web designers, MERN/PHP engineers & SEO specialists',
      'Cost-effective offshore & nearshore delivery models',
      'Structured milestone tracking and NDA-backed confidentiality',
      'Scalable capacity for agencies and growing enterprises',
    ],
    deliverables: [
      'Dedicated or Project-Based Engineering Pod',
      'Sprint Reporting & Code Handover',
      'Ongoing Maintenance & Support SLA',
    ],
    sortOrder: 11,
  },
  {
    slug: 'b2b',
    title: 'B2B Solutions',
    quote: "Don't just find customers for your products—build digital ecosystems that connect businesses effortlessly.",
    icon: 'briefcase',
    category: 'Engineering',
    short: 'Custom B2B trade portals, distributor networks, wholesale ordering platforms, and partner communication tools.',
    paragraphs: [
      'Business-to-Business (B2B) commerce spans the high-volume transactions between manufacturers, wholesalers, distributors, and enterprise buyers across every supply chain.',
      'Fidaato builds custom B2B web portals, dealer/distributor ordering systems, bulk quotation workflows, and internal collaboration platforms that streamline complex trade operations.',
      'With role-based pricing tiers, invoice tracking, and real-time stock visibility, your partners can place orders and collaborate 24/7.',
    ],
    highlightsTitle: 'B2B Platform Capabilities',
    highlights: [
      'Dealer, distributor, and wholesale ordering portals',
      'Tiered B2B pricing, bulk RFQ, and invoice management',
      'Internal team & partner collaboration workflows',
      'Integration with ERP, accounting, and inventory modules',
    ],
    deliverables: [
      'B2B Portal Architecture & UI',
      'Partner Login & Tiered Pricing Engine',
      'Order, Dispatch & Reporting Modules',
    ],
    sortOrder: 12,
  },
  {
    slug: 'training',
    title: 'Major / Minor Training',
    quote: 'The turning point in growth is discovering the core technical strength within you.',
    icon: 'graduation',
    category: 'Training',
    short: 'Industry-oriented Major & Minor project training for B.E., B.Tech, MCA, BCA, and M.Sc. IT students on live projects.',
    paragraphs: [
      'Beyond serving enterprise clients, Fidaato Infotech Pvt. Ltd. is dedicated to building competent, industry-ready IT professionals through hands-on learning programs.',
      'Students pursuing B.E., B.Tech, MCA, BCA, and IT degrees work directly in live development environments guided by practicing software engineers, web designers, and SEO specialists.',
      'From Web Development and Software Engineering to Search Engine Optimization, our curriculum pairs classroom concepts with real assignments, workshops, and live project delivery.',
    ],
    highlightsTitle: 'Training Program Highlights',
    highlights: [
      'Live project exposure for Major & Minor academic submissions',
      'Mentorship from practicing industry developers & SEO experts',
      'Structured assignments, workshops, and workplace skills prep',
      'Dedicated tracks: Web Development, Software Development & SEO',
      'Certification and career placement guidance',
    ],
    deliverables: [
      'Live Project Source Code & Documentation',
      'Practical Assignments & Lab Workshops',
      'Completion Certificate & Interview Prep',
    ],
    sortOrder: 13,
  },
  {
    slug: 'rd',
    title: 'Research & Development (R&D)',
    quote: 'Research comprises creative work undertaken systematically to expand knowledge and build future-ready solutions.',
    icon: 'flask',
    category: 'Engineering',
    short: 'Applied technology research, rapid prototyping, proof-of-concept engineering, and next-gen system architecture.',
    paragraphs: [
      'At Fidaato, innovation is embedded in our engineering culture. Our Research & Development unit continuously evaluates emerging web standards, automation workflows, and software architectures.',
      'We partner with businesses and academic innovators to build proof-of-concept prototypes, evaluate technical feasibility, and design future-proof digital products.',
    ],
    highlightsTitle: 'R&D Focus Areas',
    highlights: [
      'Proof-of-concept (PoC) and rapid technical prototyping',
      'Legacy system modernization and performance benchmarking',
      'Automation, RFID/IoT integration, and custom tooling',
      'Technical feasibility studies and architecture blueprinting',
    ],
    deliverables: [
      'Feasibility & Architecture Report',
      'Working Prototype / PoC',
      'Production Roadmap',
    ],
    sortOrder: 14,
  },
];

const SEED_TRACKS = [
  {
    slug: 'tweb',
    title: 'Website Development Training',
    quote: "While training, we don't just create websites—we mentor you so you can architect and build websites professionally.",
    icon: 'code',
    duration: '45 Days / 6 Weeks / Major & Minor Semesters',
    eligibility: 'B.E. / B.Tech / MCA / BCA / B.Sc. (IT/CS) & Beginners',
    paragraphs: [
      'Fidaato Software Solution creates a practical, mentor-led learning environment equipped with modern development workflows and real project scenarios.',
      'Whether you are starting from fundamentals or upgrading your engineering skills, our Web Development training covers front-end design, React SPAs, Node.js/Express REST APIs, MongoDB, security practices, and deployment.',
      'Students progress from clean semantic HTML/CSS layouts to full dynamic web portals, databases, and e-commerce modules ready for academic evaluation and industry interviews.',
    ],
    modules: [
      'HTML5, Semantic Markup & Accessibility Standards',
      'Modern CSS3, Flexbox, Grid & Responsive Design',
      'JavaScript ES6+, React & Client-Side Routing',
      'Node.js, Express REST APIs & JWT Authentication',
      'MongoDB / Mongoose Schema Design & Security Basics',
      'Live Minor / Major Project Deployment & Viva Prep',
    ],
    sortOrder: 1,
  },
  {
    slug: 'tseo',
    title: 'Search Engine Optimization (SEO) Training',
    quote: 'Learn directly from practicing SEO specialists and master how search engines rank modern websites.',
    icon: 'search',
    duration: '4 Weeks / 6 Weeks Industrial Track',
    eligibility: 'Students, Marketing Professionals, Entrepreneurs & Web Developers',
    paragraphs: [
      'Fidaato keeps its SEO curriculum continuously aligned with current search engine algorithms and industry hiring standards, backed by curated study guides and live site audits.',
      'Search Engine Optimization (SEO) improves the organic visibility of web pages across web, local, image, video, and vertical search results. Trainees learn how search crawlers work, what users search for, and how to turn rankings into measurable business traffic.',
      'Classroom instruction is paired with hands-on assignments, real website audits, guided e-projects, and workplace skills coaching for confident job placement.',
    ],
    modules: [
      'How Search Engines Crawl, Index & Rank Pages',
      'Keyword Research & Search Intent Mapping',
      'On-Page Optimization (Meta, Headings, Internal Linking)',
      'Technical SEO (Sitemaps, Robots.txt, Core Speed)',
      'Local SEO & Google Business Optimization',
      'Analytics, Search Console & Live Audit Project',
    ],
    sortOrder: 2,
  },
  {
    slug: 'tsoft',
    title: 'Software Development Training',
    quote: 'We provide training in a live environment so you can design, code, and ship your own real-world project.',
    icon: 'cpu',
    duration: '6 Weeks / 3 Months / Semester Major Project',
    eligibility: 'B.E. / B.Tech / MCA / BCA / M.Sc. IT Students',
    paragraphs: [
      'Our experienced, certified instructors guide participants step-by-step through structured software engineering—helping identify each student’s strengths and build true technical confidence.',
      'Software development encompasses far more than writing code: it spans requirement analysis, prototyping, modular architecture, implementation, testing, documentation, and maintenance.',
      'This program opens career pathways across application development, enterprise IT support, systems integration, and software project engineering.',
    ],
    modules: [
      'SDLC, Requirement Analysis & System Blueprinting',
      'Object-Oriented Programming & Modular Code Structure',
      'Full-Stack & Web Application Architecture',
      'Database Modeling, Queries & Data Integrity',
      'Testing, Debugging, QA & Error Handling',
      'Complete Major/Minor Project Report & Live Demo',
    ],
    sortOrder: 3,
  },
];

const SEED_PORTFOLIO = [
  {
    title: 'Corporate Web Portal & CMS Redesign',
    category: 'web',
    categoryLabel: 'Web Design & MERN',
    clientName: 'Central India Manufacturing Group',
    summary: 'Responsive corporate website with custom React CMS, SEO-friendly product catalog, and dealer inquiry routing.',
    tags: ['React', 'Node.js', 'MongoDB', 'SEO'],
    bannerVariant: '',
    sortOrder: 1,
  },
  {
    title: 'Enterprise Billing, Accounting & Inventory ERP',
    category: 'software',
    categoryLabel: 'ERP & Software',
    clientName: 'Regional Wholesale Distributors',
    summary: 'Real-time multi-branch inventory, GST invoicing, stock alerts, and executive MIS reporting portal.',
    tags: ['ERP', 'MIS Dashboard', 'Accounting', 'Role-Based Access'],
    bannerVariant: 'alt-1',
    sortOrder: 2,
  },
  {
    title: 'Smart Campus RFID Attendance & Student Portal',
    category: 'enterprise',
    categoryLabel: 'RFID & MIS',
    clientName: 'Technical Education Institute, Bhopal',
    summary: 'Automated RFID card check-in synced with attendance logs, parent notifications, and academic records.',
    tags: ['RFID Integration', 'Student MIS', 'Automated Alerts'],
    bannerVariant: 'alt-2',
    sortOrder: 3,
  },
  {
    title: 'Multi-Vendor B2B Trade & Order Platform',
    category: 'web',
    categoryLabel: 'B2B Portal',
    clientName: 'Industrial Supply Network',
    summary: 'Distributor login portal featuring tiered bulk pricing, RFQ workflow, and live order status tracking.',
    tags: ['B2B', 'MERN Portal', 'Order Workflow'],
    bannerVariant: 'alt-3',
    sortOrder: 4,
  },
  {
    title: 'Pan-India Search Visibility & Lead Campaign',
    category: 'marketing',
    categoryLabel: 'SEO & Marketing',
    clientName: 'Healthcare & Diagnostic Chain',
    summary: 'Technical SEO overhaul, local search optimization, and conversion landing pages boosting organic inquiries.',
    tags: ['Technical SEO', 'Local SEO', 'Analytics'],
    bannerVariant: '',
    sortOrder: 5,
  },
  {
    title: 'Custom CRM & Service Desk Suite',
    category: 'software',
    categoryLabel: 'CRM Software',
    clientName: 'B2B Services Enterprise, Bengaluru',
    summary: 'Lead pipeline tracking, ticket escalation, automated follow-up reminders, and sales team KPI dashboards.',
    tags: ['CRM', 'Workflow Automation', 'Reporting'],
    bannerVariant: 'alt-1',
    sortOrder: 6,
  },
];

export async function ensureSeeded() {
  const existingAdmin = await User.findOne({ email: 'admin@fidaato.in' });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Fidaato@2026', 10);
    await User.create({
      name: 'Fidaato Admin',
      email: 'admin@fidaato.in',
      passwordHash,
      role: 'admin',
    });
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(SEED_SERVICES);
  }

  if ((await TrainingTrack.countDocuments()) === 0) {
    await TrainingTrack.insertMany(SEED_TRACKS);
  }

  if ((await PortfolioProject.countDocuments()) === 0) {
    await PortfolioProject.insertMany(SEED_PORTFOLIO);
  }

  for (const [sectionKey, payload] of Object.entries(DEFAULT_SETTINGS)) {
    const exists = await SiteSetting.findOne({ sectionKey });
    if (!exists) {
      await SiteSetting.create({ sectionKey, payload });
    }
  }

  if ((await AdminNotification.countDocuments()) === 0) {
    await AdminNotification.create({
      type: 'system',
      title: 'MERN Dynamic CMS Ready',
      message: 'All website sections, Contact page, Services, Training tracks, and real-time notifications are active on MongoDB.',
      link: '/admin/dashboard?tab=settings',
      isRead: false,
    });
  }
}
