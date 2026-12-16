export interface WorkLink {
  label: string;
  url?: string;
  type: "github" | "live" | "figma" | "download" | "instagram" | "gallery" | "external";
  status?: "live" | "pending";
  pendingToast?: string;
}

export interface ShowcaseSlide {
  title: string;
  category: string;
  description: string;
  image: string;
  tags?: string[];
}

export interface WorkItem {
  id: string;
  title: string;
  description: string;
  roleTag?: string;
  tags: string[];
  image: string;
  imageAlt: string;
  isPending?: boolean;
  links: {
    primary: WorkLink;
    secondary: WorkLink;
  };
  showcaseItems?: ShowcaseSlide[];
}

export const workData: WorkItem[] = [
  {
    id: "bayesvest",
    title: "BayesVest",
    description:
      "A Bayesian portfolio recommendation app that updates investment allocations as market data changes, built around ongoing probability modeling.",
    roleTag: "Product & Documentation",
    tags: ["PyMC3", "scikit-learn", "Flutter"],
    image: "/projects/bayesvest.webp",
    imageAlt: "BayesVest continuous Bayesian portfolio recommendation dashboard",
    links: {
      primary: {
        label: "Source Code",
        url: "https://github.com/Bayes-vest",
        type: "github",
      },
      secondary: {
        label: "Project Specs",
        url: "https://github.com/Bayes-vest",
        type: "external",
      },
    },
  },
  {
    id: "babcock-100",
    title: "Babcock 100",
    description:
      "A student recognition platform for GDG on Campus Babcock that highlights 100 standout students each year through a five-criteria nomination and review process.",
    roleTag: "Full UI/UX Design",
    tags: ["Figma", "Product Design"],
    image: "/projects/babcock100.webp",
    imageAlt: "Babcock 100 student recognition platform interface",
    links: {
      primary: {
        label: "Figma Design",
        url: "https://www.figma.com/design/TK25mTiFbs2G9QxRqj78FZ/Babcock-100?node-id=0-1&t=Am7WdYnjBju3mZyk-1",
        type: "figma",
      },
      secondary: {
        label: "Live Site",
        url: "https://babcock100.com/",
        type: "live",
      },
    },
  },
  {
    id: "orbit",
    title: "Orbit",
    description:
      "A 3-day tech summit by GDG on Campus Babcock built around \"Closing the Distance\", connecting students with people in the industry through company visits and a recruiter career fair.",
    roleTag: "Design Team Lead",
    tags: ["Event Branding", "Figma", "Visual Identity"],
    image: "/projects/orbit/orbit-1.webp",
    imageAlt: "Orbit tech summit branding, keynote posters, and promotional campaign",
    links: {
      primary: {
        label: "View Summit Branding",
        type: "gallery",
      },
      secondary: {
        label: "Live Site",
        url: "https://orbit.gdgbabcock.com/",
        type: "live",
      },
    },
    showcaseItems: [
      {
        title: "The Orbit Conference — Keynote Lineup",
        category: "Event Branding",
        description:
          "Main widescreen banner for GDG on Campus Babcock announcing the summit lineup, schedule, and theme 'Closing The Distance: Innovation Beyond Limits'.",
        image: "/projects/orbit/orbit-1.webp",
        tags: ["Widescreen Banner", "Keynote Grid", "Visual Identity", "Typography"],
      },
      {
        title: "Full Speaker & Partner Grid",
        category: "Summit Poster",
        description:
          "Vertical summit poster featuring all 13 keynote speakers and panelists from MasterCard, Google, Moniepoint, and Digital Encode.",
        image: "/projects/orbit/orbit-2.webp",
        tags: ["Speaker Grid", "Conference Poster", "Editorial Layout", "Print Design"],
      },
      {
        title: "Speaker Feature — Mayowa Adewumi",
        category: "Speaker Spotlight",
        description:
          "Announcement graphic for Mayowa Adewumi, Regional Manager of Security Solutions at MasterCard, using Orbit's ultraviolet grid.",
        image: "/projects/orbit/orbit-3.webp",
        tags: ["Speaker Spotlight", "MasterCard", "Social Campaign", "Cosmic Grid"],
      },
      {
        title: "Panelist Feature — Adeife Adeoye",
        category: "Panelist Spotlight",
        description:
          "Panelist spotlight for Adeife Adeoye, Founder of Remote WorkHER, pairing portrait photography with violet lighting and session details.",
        image: "/projects/orbit/orbit-4.webp",
        tags: ["Panelist Profile", "Tech Diversity", "Neon Lighting", "Social Feed"],
      },
      {
        title: "Gadget Cartel x ORBIT — Grand Raffle Draw",
        category: "Brand Partnership",
        description:
          "Promotional poster for the summit raffle sponsored by Gadget Cartel, highlighting prizes like an Apple MacBook Air M1 and Oraimo powerbanks with QR registration.",
        image: "/projects/orbit/orbit-5.webp",
        tags: ["Sponsor Collateral", "Raffle Campaign", "3D Product Render", "Promotional"],
      },
      {
        title: "Introducing ORBIT — Campaign Carousel (01)",
        category: "Social Carousel",
        description:
          "Opening slide of the Instagram carousel introducing ORBIT to university students with a bold headline and light-streak backdrop.",
        image: "/projects/orbit/orbit-6.webp",
        tags: ["Carousel Hook", "Social Storytelling", "Kinetic Streaks", "Copywriting"],
      },
      {
        title: "The Problem — Mind The Gap (02)",
        category: "Social Carousel",
        description:
          "Second carousel slide pointing out the gap between classroom theory and practical tech work to set up why ORBIT exists.",
        image: "/projects/orbit/orbit-7.webp",
        tags: ["Problem Framing", "Infographic", "Educational", "Brand Narrative"],
      },
      {
        title: "4 Days. Real Conversations (03)",
        category: "Social Carousel",
        description:
          "Agenda breakdown slide covering the four parts of ORBIT: Virtual Hackathon, Industry Field Trip, Panel Discussions, and Mega Career Fair.",
        image: "/projects/orbit/orbit-8.webp",
        tags: ["Event Pillars", "Iconography", "Agenda Overview", "Visual Structure"],
      },
      {
        title: "Why This Matters — Access (04)",
        category: "Social Carousel",
        description:
          "Slide focused on giving students direct, face-to-face conversations with recruiters and tech leads.",
        image: "/projects/orbit/orbit-9.webp",
        tags: ["Value Proposition", "Typography Hierarchy", "Social Post", "Content Strategy"],
      },
      {
        title: "The Room Is Being Built — Call to Action (05)",
        category: "Social Carousel",
        description:
          "Closing slide encouraging students to register and share the event with friends, helping drive sign-ups for GDG on Campus Babcock.",
        image: "/projects/orbit/orbit-10.webp",
        tags: ["Call to Action", "Viral Loop", "Community Growth", "Closing Slide"],
      },
    ],
  },
  {
    id: "biv-summit",
    title: "BIV Innovation Summit 2026",
    description:
      "Part of the 50-person core committee for Babcock's 600+ attendee innovation summit with 20+ speakers and a Federal Minister. I handled technical operations and AV across 6 breakout labs while designing the accreditation passes for guests, volunteers, and university leadership.",
    roleTag: "Core Committee · Technical Operations & Design",
    tags: ["Tech Operations", "Accreditation Design", "AV Logistics", "Event Branding"],
    image: "/projects/ai_biv/biv-1.webp",
    imageAlt: "Babcock Innovation & Ventures Summit 2026 platform, accreditation passes, and keynote posters",
    links: {
      primary: {
        label: "View Passes & Keynotes",
        type: "gallery",
      },
      secondary: {
        label: "Summit Site",
        url: "https://www.babcockinnovation.com/summit",
        type: "live",
      },
    },
    showcaseItems: [
      {
        title: "Official Protocol Accreditation Pass",
        category: "Accreditation System",
        description:
          "Lanyard badge for protocol officers and VIP liaisons, using a double-sided royal blue layout with the summit emblem.",
        image: "/projects/ai_biv/biv-1.webp",
        tags: ["Lanyard Mockup", "Security Print", "Identity System", "Color Coding"],
      },
      {
        title: "Welfare & Logistics Team Pass",
        category: "Accreditation System",
        description:
          "Magenta accreditation pass for the catering and logistics crew so hall managers and security could spot them quickly across venues.",
        image: "/projects/ai_biv/biv-2.webp",
        tags: ["Venue Access", "Color Wayfinding", "Print Production", "Identity"],
      },
      {
        title: "Keynote Announcement — Prof. Afolarin Ojewole",
        category: "Executive Speaker",
        description:
          "Speaker announcement graphic for Vice-Chancellor Prof. Afolarin Ojewole, set on a deep blue and gold ribbon layout.",
        image: "/projects/ai_biv/biv-3.webp",
        tags: ["Keynote Poster", "Executive Feature", "Editorial Composition", "Digital Media"],
      },
      {
        title: "Press & Media Delegation Pass",
        category: "Accreditation System",
        description:
          "Violet and cream media badge for accredited press and campus photographers covering the main floor and photo zones.",
        image: "/projects/ai_biv/biv-4.webp",
        tags: ["Press Credential", "Tiered Access", "Print Specification", "Visual Hierarchy"],
      },
      {
        title: "Principal Officer — Dr. Olaniyi Arije",
        category: "Institutional Leadership",
        description:
          "Speaker profile graphic for Dr. Olaniyi Arije, Vice President of Advancement and Development, formatted for social announcements.",
        image: "/projects/ai_biv/biv-5.webp",
        tags: ["Leadership Poster", "Kinetic Ribbon", "Institutional Brand", "Social Campaign"],
      },
      {
        title: "Global Keynote — Abdullah Alsalmani",
        category: "Global Speaker",
        description:
          "Keynote speaker spotlight for Abdullah Alsalmani, Co-Founder and CEO of Spacepoint 'SPACE.', styled with warm amber accents.",
        image: "/projects/ai_biv/biv-6.webp",
        tags: ["International Speaker", "Tech Founder", "Speaker Spotlight", "Event Branding"],
      },
      {
        title: "Guest Support & Volunteer Pass",
        category: "Accreditation System",
        description:
          "Orange and brown volunteer lanyard with an 'Ask Me Anything' backplate so attendees could find help easily around the 6 breakout halls.",
        image: "/projects/ai_biv/biv-7.webp",
        tags: ["Volunteer Pass", "Attendee UX", "Wayfinding", "Print Design"],
      },
      {
        title: "Registration & Help Desk Pass",
        category: "Accreditation System",
        description:
          "Cyan and silver credential worn by the front-desk coordinators checking in over 600 attendees.",
        image: "/projects/ai_biv/biv-8.webp",
        tags: ["Registration Badge", "Check-in Logistics", "Frontline Identity", "Print Ready"],
      },
      {
        title: "Ushering & Delegate Hospitality Pass",
        category: "Accreditation System",
        description:
          "Berry-pink accreditation pass for the ushering team guiding guests and VIPs between the main auditorium and breakout rooms.",
        image: "/projects/ai_biv/biv-9.webp",
        tags: ["Hospitality Pass", "Color Coding", "Print System", "Wayfinding"],
      },
      {
        title: "Technical & AV Operations Pass",
        category: "Accreditation System",
        description:
          "Lime and teal badge for the technical crew running livestreams, stage audio, and breakout lab hardware.",
        image: "/projects/ai_biv/biv-10.webp",
        tags: ["Technical Crew", "AV Operations", "Stage Access", "Event Badge"],
      },
      {
        title: "Breakout Lab Venue Sign — Track 01 (Healthcare)",
        category: "Wayfinding & Signage",
        description:
          "Room sign for Track One ('AI in Digital Healthcare Infrastructure', facilitated by Okikioluwa Onamade) using red geometric accents.",
        image: "/projects/ai_biv/biv-11.webp",
        tags: ["Venue Signage", "Wayfinding", "Healthcare Track", "Print Design"],
      },
      {
        title: "Breakout Lab Venue Sign — Track 04 (Smart Governance)",
        category: "Wayfinding & Signage",
        description:
          "Navy and silver room sign for Track Four ('Smart Governance: AI for Public Administration', facilitated by Dr. Uche Nwachukwu) to help attendees navigate the halls.",
        image: "/projects/ai_biv/biv-12.webp",
        tags: ["Venue Signage", "Wayfinding", "Public Sector AI", "Print Design"],
      },
    ],
  },
  {
    id: "imprint-global",
    title: "Imprint Global",
    description:
      "Ongoing graphic design work for the ministry, from Sunday flyers and event announcements to YouTube thumbnails and merch mockups.",
    roleTag: "Graphics Design & Brand Collateral",
    tags: ["Figma", "Canva", "Program Flyers", "Visual Systems"],
    image: "/projects/imprint-global/colossians-commentary.webp",
    imageAlt: "Imprint Global promotional event flyers and brand collateral",
    links: {
      primary: {
        label: "View Flyers",
        type: "gallery",
      },
      secondary: {
        label: "Instagram",
        url: "https://www.instagram.com/imprintchurch_/",
        type: "instagram",
      },
    },
    showcaseItems: [
      {
        title: "A Commentary on the Book of Colossians",
        category: "Sermon Series",
        description:
          "Sermon series promo artwork built around 3D title lettering and warm gold lighting for Sunday screens and print flyers.",
        image: "/projects/imprint-global/colossians-commentary.webp",
        tags: ["Cinematic Lighting", "Title Typography", "Print Pre-press", "Visual Hierarchy"],
      },
      {
        title: "Special Thanksgiving Service",
        category: "Event Promotion",
        description:
          "Celebration flyer combining talking drum artwork, gold arch details, and warm terracotta tones for Imprint Global's annual thanksgiving service.",
        image: "/projects/imprint-global/thanksgiving-service.webp",
        tags: ["Cultural Identity", "Event Promotion", "Color Harmony", "Print Layout"],
      },
      {
        title: "Concerning Spirituals (Part II)",
        category: "Teaching Series",
        description:
          "Dark-toned teaching series poster featuring a gold dove and subtle scripture text in the background for social announcements.",
        image: "/projects/imprint-global/concerning-spirituals.webp",
        tags: ["Atmospheric Lighting", "Typography", "Social Feed Media", "Creative Direction"],
      },
      {
        title: "Yaba & Surulere Fellowship Launch",
        category: "Metro Outreach",
        description:
          "Lagos-inspired outreach flyer using Danfo yellow transit visuals to announce new fellowship locations around UNILAG, YABATECH, and Surulere.",
        image: "/projects/imprint-global/fellowship-launch-yaba.webp",
        tags: ["Urban Outreach", "Billboard Layout", "Transit Graphic", "Vector Typography"],
      },
      {
        title: "Welcome to July — New Month Feature",
        category: "Digital Media",
        description:
          "Monthly welcome graphic featuring 3D lettering on a lit stage with cyan highlights for social channels.",
        image: "/projects/imprint-global/welcome-to-july.webp",
        tags: ["3D Typography", "Glassmorphism", "Digital Broadcast", "Lighting Composition"],
      },
      {
        title: "Leadership & Worker Recognition",
        category: "Personnel Feature",
        description:
          "Commemorative portrait graphic honoring ministry department leads on warm neutral tones with layered background type.",
        image: "/projects/imprint-global/birthday-feature.webp",
        tags: ["Editorial Layout", "Portrait Framing", "Brand Consistency", "Watermark Design"],
      },
      {
        title: "Broadcast Giving & Lower-Third System",
        category: "Livestream Graphics",
        description:
          "Clean livestream lower-third showing Access Bank Naira and Dollar giving details, sized for 1080p YouTube broadcasts and sanctuary screens.",
        image: "/projects/imprint-global/broadcast-giving-banner.webp",
        tags: ["Broadcast Lower-Third", "Stream Overlay", "Information Design", "Pre-render"],
      },
    ],
  },
];
