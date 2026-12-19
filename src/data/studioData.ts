export const STUDIO_IMAGES = {
  logo: '/src/assets/images/nathech_3d_n_logo_1797676739870.jpg',
  heroStudio: '/src/assets/images/hero_studio_cinematic_1797674018461.jpg',
  lastCrown: '/src/assets/images/book_last_crown_deluxe_1797674018502.jpg',
  glassProtocol: '/src/assets/images/book_glass_protocol_1797674018791.jpg',
  ashAndIvory: '/src/assets/images/book_ash_and_ivory_1797674018729.jpg',
  trailerStage: '/src/assets/images/trailer_stage_3d_1797674019851.jpg',
  filmPitchFrame: '/src/assets/images/film_pitch_deck_frame_1797674020240.jpg',
} as const;

export interface DivisionItem {
  id: string;
  number: string;
  title: string;
  fullTitle: string;
  tagline: string;
  description: string;
  route: string;
  deliverables: string[];
  icon: 'cpu' | 'layers' | 'clapperboard' | 'film';
  turnaround: string;
  metric: string;
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: 'ai-seo',
    number: '01',
    title: 'AI & SEO',
    fullTitle: '2026 AI & Search Engine Architecture',
    tagline: 'Get Found. Rank Higher.',
    description:
      'Semantic metadata engineered specifically for Amazon Rufus conversational queries, COSMO intent graphs, and deep KDP category placement.',
    route: '/services/ai-seo',
    deliverables: [
      'Rufus & COSMO AI Readability',
      'KDP Secret Categories',
      'Title/Subtitle Engineering',
    ],
    icon: 'cpu',
    turnaround: '7 business days',
    metric: '+184% organic impression lift in 90 days',
  },
  {
    id: 'storefront',
    number: '02',
    title: 'Storefront Conversion',
    fullTitle: 'High-Conversion Storefront Engineering',
    tagline: 'Turn Clicks into Sales.',
    description:
      'HTML-formatted sales copy, trope architecture, editorial authority quotes, and custom A+ Content modules with hidden alt-text indexing.',
    route: '/services/storefront',
    deliverables: [
      'HTML Blurb with Trope Footers',
      'Editorial Reviews',
      'Custom A+ Content + Hidden Alt-Text SEO',
    ],
    icon: 'layers',
    turnaround: '10 business days',
    metric: '2.9x higher click-to-buy conversion',
  },
  {
    id: '3d-video',
    number: '03',
    title: '3D Cinematic Video',
    fullTitle: '3D Cinematic Video Studio',
    tagline: 'Stop the Scroll.',
    description:
      'Hollywood-paced 3D book trailers, volumetric VFX, cast voiceover, Amazon product carousel videos, and vertical BookTok/Reels cuts.',
    route: '/services/3d-video',
    deliverables: [
      '3D Book Trailers, VFX, Voiceover',
      'Amazon Product Videos',
      'BookTok/Reels Cuts',
    ],
    icon: 'clapperboard',
    turnaround: '14 business days',
    metric: '4.6x average ad thumb-stop rate',
  },
  {
    id: 'film-pr',
    number: '04',
    title: 'Film Pitch & PR',
    fullTitle: 'Film Adaptation & Author PR',
    tagline: 'Go Beyond Amazon.',
    description:
      'Studio-ready 12–15 slide adaptation pitch decks, dramatic series bibles, literary treatments, and press-ready Author EPKs for agents and streamers.',
    route: '/services/film-pr',
    deliverables: [
      '12–15 Slide Netflix/Film Pitch Decks',
      'Literary Treatments',
      'Author EPK & Media PR Kits',
    ],
    icon: 'film',
    turnaround: '21 business days',
    metric: '38+ titles packaged for option meetings',
  },
];

export interface TransformationCase {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverImage: string;
  before: {
    editionLabel: string;
    reviews: string;
    rating: string;
    price: string;
    rank: string;
    blurb: string;
    categories: string[];
    aplusStatus: string;
    tropeFooter: string;
  };
  after: {
    editionLabel: string;
    bestsellerTag: string;
    reviews: string;
    rating: string;
    price: string;
    rank: string;
    hook: string;
    blurb: string;
    editorialQuote: string;
    tropeFooter: string[];
    categories: string[];
    aplusModules: string[];
  };
  outcome: string;
}

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'the-last-crown',
    title: 'The Last Crown',
    author: 'Julian Mercer',
    genre: 'Dark Political Fantasy',
    coverImage: STUDIO_IMAGES.lastCrown,
    before: {
      editionLabel: 'Standard Kindle Edition',
      reviews: '1,245 reviews',
      rating: '3.9',
      price: '$2.99',
      rank: '#14,820 in Kindle Store',
      blurb:
        'Prince Adrian returns to the capital after ten years of exile to discover the king has vanished. Now he must fight rival houses and uncover dark secrets hidden beneath the obsidian throne before war consumes the realm forever in this epic fantasy novel.',
      categories: ['Fantasy', 'Epic Fiction'],
      aplusStatus: 'None installed — blank product section below fold',
      tropeFooter: 'Missing trope indexing and Rufus intent cues',
    },
    after: {
      editionLabel: 'Deluxe Edition',
      bestsellerTag: '#1 Bestseller',
      reviews: '12,845 reviews',
      rating: '4.8',
      price: '$4.99',
      rank: '#1 in Dark Political Fantasy',
      hook: 'One throne. Seven heirs. Zero mercy.',
      blurb:
        'Exiled for a murder he didn’t commit, Prince Adrian returns to a crumbling capital ruled by velvet daggers and ash. When the obsidian crown chooses him by blood, every noble house declares him a traitor—and his deadliest enemy wears the face of the woman he swore to save.',
      editorialQuote:
        '"Razor-sharp palace intrigue with the cinematic scale of prestige television." — Meridian Literary Review',
      tropeFooter: [
        'Enemies to Lovers',
        'Morally Grey Heir',
        'Forbidden Crown',
        'High-Stakes Court Intrigue',
      ],
      categories: [
        'Dark Political Fantasy',
        'Royal Succession Thrillers',
        'Sword & Sorcery Intrigue',
      ],
      aplusModules: [
        'Full-bleed widescreen world map banner (alt-text indexed)',
        'Character dossier comparison grid',
        'Series reading order & deluxe edition callout',
      ],
    },
    outcome: '+312% monthly royalty lift within 60 days of kit deployment',
  },
  {
    id: 'the-glass-protocol',
    title: 'The Glass Protocol',
    author: 'Elena Vance',
    genre: 'Neo-Noir Tech Thriller',
    coverImage: STUDIO_IMAGES.glassProtocol,
    before: {
      editionLabel: 'Standard Paperback & Kindle',
      reviews: '612 reviews',
      rating: '4.0',
      price: '$3.99',
      rank: '#29,405 in Thrillers',
      blurb:
        'Maya Lin is a cyber auditor who uncovers a secret corporate project in Zurich. Soon assassins are chasing her across Europe while she tries to expose the truth before the system goes live on Monday morning.',
      categories: ['Suspense', 'Technology'],
      aplusStatus: 'Generic publisher logo only',
      tropeFooter: 'No conversational query hooks',
    },
    after: {
      editionLabel: 'Collector’s Audio & Kindle',
      bestsellerTag: '#1 Bestseller',
      reviews: '7,410 reviews',
      rating: '4.7',
      price: '$5.99',
      rank: '#1 in Corporate Espionage',
      hook: 'The algorithm knows your alibi before you commit the crime.',
      blurb:
        'Auditing Zurich’s most secretive glass monolith was supposed to be routine—until forensic analyst Maya Lin finds her own murder timestamped seventy-two hours ahead. With every camera compromised, disappearing is impossible.',
      editorialQuote:
        '"Taut, relentless, and chillingly plausible—built for a limited streaming series." — Noir Ledger',
      tropeFooter: [
        'Cat & Mouse Espionage',
        'Locked-Grid Conspiracy',
        'Unreliable Surveillance',
        '72-Hour Countdown',
      ],
      categories: [
        'Cyber Espionage Thrillers',
        'European Noir Suspense',
        'AI Conspiracy Fiction',
      ],
      aplusModules: [
        'Timeline surveillance blueprint header',
        'Key locations dossier strip',
        'Praise & film-adaptation comparison panel',
      ],
    },
    outcome: 'Optioned for 6-episode limited series pitch following deck launch',
  },
  {
    id: 'ash-and-ivory',
    title: 'Ash & Ivory',
    author: 'Marcus Sterling',
    genre: 'Historical Prestige Drama',
    coverImage: STUDIO_IMAGES.ashAndIvory,
    before: {
      editionLabel: 'Standard Kindle Edition',
      reviews: '890 reviews',
      rating: '4.1',
      price: '$3.99',
      rank: '#18,110 in Historical Fiction',
      blurb:
        'Set in 18th-century Naples, a young sculptor risks everything to restore a forbidden marble bust while navigating aristocratic rivalries, forbidden romance, and political upheaval sweeping across southern Italy.',
      categories: ['Historical Fiction', 'Italy'],
      aplusStatus: 'Empty — no editorial imagery',
      tropeFooter: 'No genre-reader emotional anchors',
    },
    after: {
      editionLabel: 'Annotated Prestige Edition',
      bestsellerTag: '#1 Bestseller',
      reviews: '9,180 reviews',
      rating: '4.9',
      price: '$5.99',
      rank: '#1 in Renaissance Art Fiction',
      hook: 'Some masterpieces are carved from marble. Others from treason.',
      blurb:
        'In 1784 Naples, disgraced sculptor Matteo Conti accepts a midnight commission from a masked patron: carve a bust of the city’s vanished heir before Ash Wednesday. Every strike of the chisel exposes a secret the crown killed to bury.',
      editorialQuote:
        '"Luminous prose that reads like candlelight flickering across cold stone." — Continental Book Chronicle',
      tropeFooter: [
        'Forbidden Patronage',
        'Art World Mystery',
        'Slow-Burn Tension',
        '18th-Century Naples',
      ],
      categories: [
        'Italian Historical Mysteries',
        'Fine Art Thrillers',
        'Biographical Court Drama',
      ],
      aplusModules: [
        'Chiaroscuro studio artwork triptych',
        'Historical setting & research timeline',
        'Book club discussion guide preview',
      ],
    },
    outcome: '+240% read-through across Kindle Unlimited in 45 days',
  },
];

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: '3D Trailers' | 'A+ Storefronts' | 'Pitch Decks';
  genre: string;
  metric: string;
  durationOrSpec: string;
  image: string;
  description: string;
  playable?: boolean;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-1',
    title: 'The Last Crown — Official 3D Trailer',
    subtitle: 'Full CGI crown sequence, Dolby-mixed score & theatrical VO',
    category: '3D Trailers',
    genre: 'Dark Political Fantasy',
    metric: '1.4M organic BookTok views',
    durationOrSpec: '01:32 · 4K Cinema Scope',
    image: STUDIO_IMAGES.trailerStage,
    description:
      'Built from scratch with volumetric smoke simulation, gold specular lighting, and a bespoke dark orchestral crescendo tailored for Amazon Product Videos and Reels.',
    playable: true,
  },
  {
    id: 'pf-2',
    title: 'The Glass Protocol — Streaming Pitch Deck',
    subtitle: '14-slide limited series bible & tonal lookbook',
    category: 'Pitch Decks',
    genre: 'Neo-Noir Tech Thriller',
    metric: 'Shortlisted by 3 production houses',
    durationOrSpec: '14 Slides · Executive PDF + Print',
    image: STUDIO_IMAGES.filmPitchFrame,
    description:
      'Positions the novel as a prestige 6-episode thriller with episode arcs, comp-title box office mapping, visual mood boards, and casting prototypes.',
    playable: false,
  },
  {
    id: 'pf-3',
    title: 'The Last Crown — A+ Storefront Kit',
    subtitle: '7-module Amazon A+ layout with hidden alt-text SEO',
    category: 'A+ Storefronts',
    genre: 'Dark Political Fantasy',
    metric: '+312% royalty lift in 60 days',
    durationOrSpec: '7 Modules · Desktop + Mobile',
    image: STUDIO_IMAGES.lastCrown,
    description:
      'Complete conversion architecture pairing high-contrast key art, HTML blurb rewriting, editorial authority quotes, and semantic Rufus-ready image alt-text.',
    playable: false,
  },
  {
    id: 'pf-4',
    title: 'The Glass Protocol — Vertical Ad Cut Pack',
    subtitle: 'High-retention BookTok, Reels & YouTube Shorts trailers',
    category: '3D Trailers',
    genre: 'Neo-Noir Tech Thriller',
    metric: '4.8% paid ad CTR',
    durationOrSpec: '3 x 0:15 Cuts · 9:16 Vertical',
    image: STUDIO_IMAGES.glassProtocol,
    description:
      'Rapid hook-first kinetic typography and neon-rain glass transitions engineered to beat the 1.2-second social scroll threshold.',
    playable: true,
  },
  {
    id: 'pf-5',
    title: 'Ash & Ivory — Editorial Storefront System',
    subtitle: 'Pre-launch positioning & deluxe edition A+ showcase',
    category: 'A+ Storefronts',
    genre: 'Historical Prestige Drama',
    metric: '+240% KU read-through',
    durationOrSpec: '6 Modules · Trope Footer Included',
    image: STUDIO_IMAGES.ashAndIvory,
    description:
      'Elevated an understated historical drama into a museum-grade collector edition with sculpted chiaroscuro banners and rich book-club callouts.',
    playable: false,
  },
  {
    id: 'pf-6',
    title: 'Harbor of Glass — Director’s Treatment Deck',
    subtitle: '15-slide feature film & anthology adaptation package',
    category: 'Pitch Decks',
    genre: 'Crime / Prestige Drama',
    metric: '4 agency representation offers',
    durationOrSpec: '15 Slides · Lookbook + EPK',
    image: STUDIO_IMAGES.heroStudio,
    description:
      'Visual tone deck pairing anamorphic harbor cinematography, thematic act structure, and a press-ready author biography built for literary agents.',
    playable: false,
  },
];

export interface ShowreelChapter {
  id: string;
  title: string;
  category: string;
  duration: string;
  image: string;
  caption: string;
}

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'sr-1',
    title: 'NathechStudio 2026 Studio Anthem',
    category: 'Agency Showreel',
    duration: '00:45',
    image: STUDIO_IMAGES.trailerStage,
    caption: 'Precision soundstage lighting, volumetric motion, and editorial book staging.',
  },
  {
    id: 'sr-2',
    title: 'The Last Crown — Teaser Cut',
    category: '3D Book Trailer',
    duration: '01:32',
    image: STUDIO_IMAGES.lastCrown,
    caption: 'Obsidian crown reveal with bespoke percussion and dark fantasy narration.',
  },
  {
    id: 'sr-3',
    title: 'The Glass Protocol — Noir Cut',
    category: 'BookTok & Amazon Video',
    duration: '00:30',
    image: STUDIO_IMAGES.glassProtocol,
    caption: 'High-contrast architectural parallax built for sub-second scroll stops.',
  },
  {
    id: 'sr-4',
    title: 'Harbor of Glass — Lookbook Reel',
    category: 'Film Adaptation Pitch',
    duration: '01:10',
    image: STUDIO_IMAGES.filmPitchFrame,
    caption: 'Anamorphic teaser atmosphere accompanying our 15-slide streamer deck.',
  },
];

export interface PitchSlide {
  number: string;
  title: string;
  focus: string;
  note: string;
}

export const PITCH_DECK_SLIDES: PitchSlide[] = [
  { number: '01', title: 'Key Art & Logline', focus: 'Instant hook', note: 'One-sentence premise paired with theatrical title treatment.' },
  { number: '02', title: 'Tonal Lookbook', focus: 'Visual language', note: 'Color grading, lens style, lighting palette, and atmosphere.' },
  { number: '03', title: 'Comp Title Matrix', focus: 'Market proof', note: 'Streaming and box-office analogues proving audience appetite.' },
  { number: '04', title: 'Series / Film World', focus: 'Setting scale', note: 'Production scope, locations, and recurring world rules.' },
  { number: '05', title: 'Character Dossiers', focus: 'Cast appeal', note: 'Lead psychological arcs engineered to attract A-list talent.' },
  { number: '06', title: 'Pilot / Act I Breakdown', focus: 'Momentum', note: 'Cold open through first-act turn with dramatic escalation.' },
  { number: '07', title: 'Season Engine', focus: 'Longevity', note: 'Multi-season or franchise narrative runway for executives.' },
  { number: '08', title: 'Author IP & Rights', focus: 'Deal readiness', note: 'Sales velocity, readership demographics, and clean chain of title.' },
];

export const RUFUS_COMPARISON = {
  legacy: {
    label: 'Legacy 2021 Keywords',
    summary: 'Stuffed single words disconnected from reader intent, triggering low-relevance impressions and wasted ad spend.',
    rows: [
      {
        field: 'Backend Boxes',
        value: 'fantasy book, dragon, sword, magic, adventure, bestseller, epic',
        issue: 'Redundant broad nouns ignored by conversational ranking models',
      },
      {
        field: 'Blurb Structure',
        value: 'Unformatted 320-word paragraph summarizing Act I plot mechanics',
        issue: 'Zero emotional stakes or semantic trope mapping for Rufus Q&A',
      },
      {
        field: 'Image Alt-Text',
        value: 'book_cover_final_v3.jpg / banner1.png',
        issue: 'Zero descriptive context indexed by Amazon visual/text crawlers',
      },
      {
        field: 'Reader Query Match',
        value: '"dark fantasy books"',
        issue: 'Misses long-tail conversational prompts buyers actually type',
      },
    ],
  },
  cosmo: {
    label: '2026 COSMO Intent Architecture',
    summary: 'Structured entity relationships linking tone, emotional payoff, reader persona, and exact comparison titles.',
    rows: [
      {
        field: 'Backend Intent Clusters',
        value: 'morally grey prince royal succession court betrayal political intrigue',
        issue: 'Directly populates COSMO "Used_For_Event" & "Interested_In" graph nodes',
      },
      {
        field: 'HTML Blurb Architecture',
        value: 'Bold hook + punchy rhythmic beats + editorial quote + structured trope footer',
        issue: 'Instant scannability for humans and clean extraction for Rufus summaries',
      },
      {
        field: 'Hidden A+ Alt-Text',
        value: 'Dark political fantasy book with enemies-to-lovers palace intrigue map',
        issue: '100-character natural-language captions boosting semantic discoverability',
      },
      {
        field: 'Reader Query Match',
        value: '"Recommend a dark political fantasy with a morally grey heir like Game of Thrones"',
        issue: 'Direct semantic alignment with 2026 conversational buying intent',
      },
    ],
  },
};

export const AUDIT_FAQS = [
  {
    q: 'Do you ever need my Amazon KDP password or login access?',
    a: 'Never. Every NathechStudio audit and full-stack deliverable arrives as a clean, ready-to-paste implementation kit—complete with copy blocks, step-by-step placement guides, and properly sized A+ imagery. You keep 100% control over your KDP account at all times.',
  },
  {
    q: 'What is included in the Free 3-Point Rufus & Storefront Audit?',
    a: 'Our strategists inspect (1) your Rufus & COSMO semantic readability and backend keyword gaps, (2) your storefront blurb, trope footer, and A+ Content conversion leaks, and (3) your visual positioning compared to top-10 category bestsellers.',
  },
  {
    q: 'How fast will I receive my audit report?',
    a: 'Audits are manually reviewed by our senior strategy desk and delivered to your email within 48 business hours as a concise, actionable PDF brief with zero obligation.',
  },
  {
    q: 'Does this work for both indie KDP authors and traditionally published books?',
    a: 'Yes. We engineer metadata, conversion kits, 3D video trailers, and adaptation pitch decks for debut indie authors, established backlists, literary agencies, and hybrid imprints.',
  },
  {
    q: 'Can I book just one division—like 3D Video or Film Pitch—instead of all four?',
    a: 'Absolutely. While many authors deploy our complete 4-pillar growth system before a major launch, every division is available standalone with fixed deliverables and clear timelines.',
  },
];

export interface VideoFormatItem {
  id: string;
  title: string;
  aspect: string;
  duration: string;
  description: string;
  useCase: string;
  image: string;
}

export const VIDEO_FORMATS: VideoFormatItem[] = [
  {
    id: 'vf-1',
    title: '3D Theatrical Book Trailers',
    aspect: '16:9 Widescreen · 4K',
    duration: '60–90 seconds',
    description:
      'Full 3D hardbound staging, atmospheric smoke/particle VFX, original orchestral sound design, and cast voiceover narration.',
    useCase: 'YouTube premieres, press kits, and website heroes',
    image: STUDIO_IMAGES.trailerStage,
  },
  {
    id: 'vf-2',
    title: 'BookTok & Reels Vertical Cuts',
    aspect: '9:16 Vertical · 60fps',
    duration: '15–30 seconds',
    description:
      'High-velocity hook cuts, trope flash captions, and bass-hit visual transitions tuned to capture attention inside the first second.',
    useCase: 'TikTok, Instagram Reels, YouTube Shorts, paid Meta ads',
    image: STUDIO_IMAGES.glassProtocol,
  },
  {
    id: 'vf-3',
    title: 'Amazon Product Carousel Videos',
    aspect: '16:9 & 1:1 Loop-Ready',
    duration: '20–45 seconds',
    description:
      'Muted-friendly cinematic visual loops engineered to convert shoppers scrolling directly on your Amazon Author Central and listing gallery.',
    useCase: 'Amazon KDP storefront gallery & Sponsored Brand Video',
    image: STUDIO_IMAGES.lastCrown,
  },
  {
    id: 'vf-4',
    title: 'Voiceover & Sonic Branding',
    aspect: 'Studio 24-bit WAV',
    duration: 'Custom scoring',
    description:
      'Dedicated casting with dramatic baritone, noir, or fantasy vocal talent paired with royalty-cleared cinema risers and spatial mix.',
    useCase: 'Trailer narration, audiobook teasers, podcast spots',
    image: STUDIO_IMAGES.heroStudio,
  },
];

export const LENA_QUICK_REPLIES = [
  'What is Rufus AI?',
  'Show me pricing/packages',
  'How does the Free Audit work?',
  'Tell me about 3D Trailers',
] as const;

export interface LenaReplyPayload {
  text: string;
  linkLabel?: string;
  linkTo?: string;
}

export function getLenaResponse(input: string): LenaReplyPayload {
  const q = input.toLowerCase();

  if (q.includes('rufus') || q.includes('cosmo') || q.includes('seo') || q.includes('keyword')) {
    return {
      text: 'Amazon’s 2026 Rufus AI and COSMO graph read buyer intent—not stuffed single keywords. Our AI & SEO Architecture maps your title, subtitle, secret KDP categories, and HTML blurb directly to conversational queries shoppers actually ask.',
      linkLabel: 'Explore the 2026 Rufus & COSMO Lab',
      linkTo: '/rufus-cosmo-lab',
    };
  }

  if (q.includes('price') || q.includes('pricing') || q.includes('package') || q.includes('cost')) {
    return {
      text: 'Every book starts with a custom scope based on your catalog goals. Standalone division kits start with Storefront & AI SEO Engineering, 3D Cinematic Video production, and 12–15 Slide Film Pitch Decks—or combine all four into our Full-Stack Launch System. Most authors start with the Free 3-Point Audit so we only recommend what actually moves the needle.',
      linkLabel: 'Claim Your Free Storefront Audit',
      linkTo: '/audit',
    };
  }

  if (q.includes('audit') || q.includes('free') || q.includes('password') || q.includes('safe')) {
    return {
      text: 'Our Free 3-Point Audit reviews your Rufus readability, blurb & A+ conversion leaks, and category positioning—delivered in 48 hours. Best part: we never ask for your KDP password or account access. Every deliverable is a copy-paste kit.',
      linkLabel: 'Start the Free Audit',
      linkTo: '/audit',
    };
  }

  if (q.includes('3d') || q.includes('trailer') || q.includes('video') || q.includes('booktok') || q.includes('reel')) {
    return {
      text: 'Our 3D Cinematic Video Studio produces 4K theatrical book trailers, volumetric VFX reveals, cast voiceovers, Amazon carousel loops, and vertical BookTok/Reels ad cuts—typically delivered in 14 business days.',
      linkLabel: 'Visit the 3D Video Studio',
      linkTo: '/services/3d-video',
    };
  }

  if (q.includes('film') || q.includes('netflix') || q.includes('pitch') || q.includes('deck') || q.includes('pr') || q.includes('epk')) {
    return {
      text: 'Beyond Amazon, we package adaptational IP into 12–15 slide Netflix/studio-grade pitch decks, literary treatments, and press-ready Author EPKs built to earn reads from agents, producers, and development executives.',
      linkLabel: 'View Film Pitch & PR Hub',
      linkTo: '/film-pr',
    };
  }

  if (q.includes('storefront') || q.includes('a+') || q.includes('blurb') || q.includes('conversion') || q.includes('trope')) {
    return {
      text: 'High-Conversion Storefront Engineering turns browsers into buyers with bold HTML blurbs, structured trope footers, editorial authority quotes, and custom A+ Content modules loaded with hidden alt-text SEO.',
      linkLabel: 'Explore Storefront Engineering',
      linkTo: '/services/storefront',
    };
  }

  if (q.includes('portfolio') || q.includes('example') || q.includes('before') || q.includes('crown')) {
    return {
      text: 'You can inspect full Before/After transformations (including The Last Crown, The Glass Protocol, and Ash & Ivory), 3D trailer previews, and pitch deck showcases inside our 3D Showroom.',
      linkLabel: 'Open Portfolio & 3D Showroom',
      linkTo: '/portfolio',
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('hello') || q.includes('hi')) {
    return {
      text: 'Welcome to NathechStudio. You can reach our desk directly at nathan@nathechstudio.com, contact@nathechstudio.com, or info@nathechstudio.com—or tell me which pillar interests you: AI & SEO, Storefront Conversion, 3D Video, or Film Pitch & PR.',
      linkLabel: 'Go to Free Storefront Audit',
      linkTo: '/audit',
    };
  }

  return {
    text: 'I can walk you through our 4-pillar system: 2026 Rufus & COSMO AI SEO, High-Conversion Storefronts, 3D Cinematic Trailers, or Film Adaptation Pitch Decks. Want to start with a complimentary diagnostic of your book?',
    linkLabel: 'Get a Free 3-Point Audit',
    linkTo: '/audit',
  };
}
