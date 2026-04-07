export const DEFAULT_SITE_CONTENT = {
  siteSettings: {
    siteTitle: 'ADLUME | Premium Creative Marketing & Branding Agency',
    siteDescription:
      'A multi-disciplinary creative marketing agency building awe-inspiring campaigns, striking brand identities, and high-conversion digital experiences.',
    siteKeywords:
      'creative agency, marketing agency, brand identity, digital marketing, ad campaigns, web design, SEO, growth strategy',
    siteAuthor: 'ADLUME Studio',
    siteUrl: 'https://adlume.com/',
  },
  hero: {
    eyebrow: 'Adlume Creative Agency',
    titleLines: ['Digital', 'Experience', 'Architecture'],
    outlinedLineIndex: 1,
    backgroundImage:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=90&w=2564&auto=format&fit=crop',
    backgroundAlt: 'Creative Abstract',
    badgeText: 'Explore Our Featured Campaigns',
    badgeTarget: 'portfolio',
  },
  about: {
    backgroundLines: ['NOT YOUR AVERAGE', 'CREATIVE AGENCY'],
    imageUrl:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=90&w=1400&auto=format&fit=crop',
    imageAlt: 'Creative Studio Abstract',
    heading:
      'We engineer growth through subtraction. We build identities that disrupt and narratives that dominate.',
    paragraphs: [
      'Founded on a simple thesis: impact comes from removing the unnecessary. We discard what does not earn its place. Form follows function, but aesthetics govern emotional resonance.',
      'We do not settle for templates or industry standards. We challenge assumptions, creating elegant, high-performance systems designed to scale visionary brands globally.',
    ],
    stats: [
      { value: 10, suffix: '+', label: 'Years Active' },
      { value: 150, suffix: '+', label: 'Campaigns Built' },
      { value: 40, suffix: '+', label: 'Global Partners' },
    ],
  },
  services: {
    eyebrow: 'Expertise',
    titleLines: ['Disciplines of', 'Influence'],
    outlinedLineIndex: 1,
    items: [
      {
        id: 'brand-strategy',
        num: '01',
        name: 'Brand Strategy',
        desc: 'Identity systems built for market dominance',
        fullDesc:
          'We architect brand foundations that disrupt. Through strategic positioning, audience research, and visual systems, we create coherent narratives that capture entire market shares.',
        img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop',
        detailTitle: 'BRAND',
        detailSubtitle: 'Strategy',
        detailDesc: 'Positioning, naming, and identity systems designed for total market dominance.',
        works: [
          { id: 1, title: 'LUMINA', client: 'Identity', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=90' },
          { id: 2, title: 'OAK & IRON', client: 'Rebrand', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1400&q=90' },
          { id: 3, title: 'ALTURA', client: 'Architecture', img: 'https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=1400&q=90' },
          { id: 4, title: 'SYNTH', client: 'Guidelines', img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1400&q=90' },
        ],
      },
      {
        id: 'webdesign',
        num: '02',
        name: 'Digital Platforms',
        desc: 'Experiences that engage, convert, and scale',
        fullDesc:
          'We design digital marketing architectures that marry data and emotion. From high-conversion SaaS landing pages to fully immersive WebGL omni-channel funnels.',
        img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop',
        detailTitle: 'DIGITAL',
        detailSubtitle: 'Platforms',
        detailDesc: 'Immersive web experiences and high-conversion landing pages built for extreme performance.',
        works: [
          { id: 1, title: 'AURA', client: 'Spatial', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400&q=90' },
          { id: 2, title: 'NEXUS', client: 'E-Commerce', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=90' },
          { id: 3, title: 'VERTEX', client: 'Corporate', img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1400&q=90' },
          { id: 4, title: 'FLUX UI', client: 'SaaS Funnel', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=90' },
          { id: 5, title: 'ECHO', client: 'Microsite', img: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=1400&q=90' },
        ],
      },
      {
        id: 'content-creation',
        num: '03',
        name: 'Motion Content',
        desc: 'Narrative told through compelling media',
        fullDesc:
          'From viral micro-content to premium cinematic brand films, we use storytelling and advanced 3D motion graphics to create deep emotional resonance with your audience.',
        img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
        detailTitle: 'MOTION',
        detailSubtitle: 'Creation',
        detailDesc: 'Narrative storytelling through motion graphics, premium film, and viral micro-content.',
        works: [
          { id: 1, title: 'STILLNESS', client: 'Brand Film', img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1400&q=90' },
          { id: 2, title: 'VELOCITY', client: '3D Animation', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1400&q=90' },
          { id: 3, title: 'MOMENTUM', client: 'Social', img: 'https://images.unsplash.com/photo-1600508774634-4e11d34730e2?w=1400&q=90' },
          { id: 4, title: 'FRAME', client: 'Identity', img: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1400&q=90' },
        ],
      },
      {
        id: 'seo',
        num: '04',
        name: 'Growth & SEO',
        desc: 'Flawless execution of organic reach',
        fullDesc:
          'We build robust, scalable growth architectures. Utilizing incredibly fast modern stacks and surgical keyword targeting, our SEO engineering brings visionary brands to page one.',
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        detailTitle: 'GROWTH',
        detailSubtitle: 'Engineering',
        detailDesc: 'Data-driven architectures that catapult visionary brands to page one.',
        works: [
          { id: 1, title: 'SCALE', client: 'SEO Audit', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=90' },
          { id: 2, title: 'REACH', client: 'Omni-channel', img: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1400&q=90' },
          { id: 3, title: 'CONVERT', client: 'Performance', img: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=1400&q=90' },
          { id: 4, title: 'RANK', client: 'Content', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1400&q=90' },
        ],
      },
    ],
  },
  portfolio: {
    eyebrow: 'Featured Campaigns',
    title: 'Our signatures of',
    accent: 'market disruption.',
    buttonLabel: 'View All Campaigns',
    items: [
      {
        id: 1,
        title: 'FORMA',
        year: '2024',
        category: 'Campaign',
        desc: 'A global product launch and influencer campaign',
        tags: 'Campaign / Social',
        img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=1000&fit=crop&q=90',
      },
      {
        id: 2,
        title: 'LINES',
        year: '2024',
        category: 'Digital',
        desc: 'High-conversion growth funnel and editorial platform',
        tags: 'Web / Growth',
        img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1400&h=1000&fit=crop&q=90',
      },
      {
        id: 3,
        title: 'STILL',
        year: '2023',
        category: 'Motion',
        desc: 'Award-winning narrative TVC and digital video ad',
        tags: 'Film / Ads',
        img: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1400&h=1000&fit=crop&q=90',
      },
      {
        id: 4,
        title: 'DEPTH',
        year: '2024',
        category: 'Branding',
        desc: 'Complete brand positioning and visual identity overhaul',
        tags: 'Brand / Strategy',
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&h=1000&fit=crop&q=90',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Words From Partners',
    items: [
      {
        quote:
          'They approached our brand brief not as a job, but as an argument worth having. The rigour of their process is matched only by the elegance of the outcome.',
        name: 'SARAH CHEN',
        role: 'Chief Brand Officer, Meridian Group',
      },
      {
        quote:
          'Working with this studio forced us to articulate what we actually stood for - not just what we wanted to look like. That is rare.',
        name: 'JAMES OKAFOR',
        role: 'Founder, Ledge Capital',
      },
      {
        quote:
          'The design is so quiet it is loud. Everyone who sees our new identity asks the same question: who did this?',
        name: 'AMELIE NORTH',
        role: 'Creative Director, Folio Press',
      },
    ],
  },
  blog: {
    enabled: false,
    eyebrow: 'Journal',
    title: 'Notes on',
    accent: 'attention and growth.',
    description:
      'A future editorial layer for strategy notes, campaign breakdowns, and operating ideas that help prospects understand how we think.',
    posts: [
      {
        id: 'premium-launches',
        category: 'Demand Systems',
        readTime: '6 min read',
        title: 'How premium launches keep compounding after the first week.',
        excerpt:
          'The strongest campaigns are built to keep learning after launch, not restart from zero every quarter.',
      },
      {
        id: 'repositioning-brief',
        category: 'Brand Strategy',
        readTime: '4 min read',
        title: 'Why repositioning usually fails before the first creative round.',
        excerpt:
          'When the brief is vague, every asset gets asked to do the strategy work. That is where the waste starts.',
      },
      {
        id: 'organic-funnel',
        category: 'Growth & SEO',
        readTime: '5 min read',
        title: 'What high-intent organic traffic looks like in a modern funnel.',
        excerpt:
          'Organic reach works best when content, UX, and conversion architecture are planned as a single system.',
      },
    ],
  },
  leadForm: {
    eyebrow: 'Lead Intake',
    titlePrefix: 'Turn interest',
    titleAccent: 'into pipeline.',
    description:
      'Share the growth goal, service area, and budget band you are planning around. We will review fit first, then respond with the cleanest next step.',
    benefits: [
      'A fit check and response within 24 hours.',
      'A recommended scope, service mix, and next step.',
      'A cleaner brief before we ever get on a call.',
    ],
    contactEmail: 'hello@adlume.com',
    contactPhone: '+1 (555) 000-0000',
    helperText:
      'Prefer a brief by email first? Send the essentials and we will map the next move.',
    servicePlaceholder: 'Select one',
    budgetOptions: [
      'Under $5k',
      '$5k - $15k',
      '$15k - $30k',
      '$30k+',
    ],
    timelineOptions: [
      'Immediately',
      'Within 30 days',
      'This quarter',
      'Exploring options',
    ],
    successTitle: 'Lead Captured',
    successMessage:
      'Your lead has been submitted and is now visible inside the CMS dashboard.',
    mailFallbackTitle: 'Lead Draft Ready',
    mailFallbackMessage:
      'Your mail app has been opened with the lead brief, budget range, and service interest prefilled.',
    submitLabel: 'Start Lead Review ->',
    submittingLabel: 'Submitting Lead...',
  },
  footer: {
    line1: 'Where Vision',
    line2: 'meets precision.',
    brand: 'ADLUME',
    copyrightName: 'ADLUME STUDIO',
    socialLinks: [
      { label: 'Instagram', href: '#', icon: 'instagram' },
      { label: 'X', href: '#', icon: 'x' },
      { label: 'Facebook', href: '#', icon: 'facebook' },
      { label: 'LinkedIn', href: '#', icon: 'linkedin' },
    ],
  },
};
