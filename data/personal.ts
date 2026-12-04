export interface SocialLink {
  label: string;
  url: string;
  icon: string;
  isExternal?: boolean;
}
export interface CurrentlyItem {
  id: string;
  category: "Listening" | "Reading" | "Building" | "Exploring";
  title: string;
  subtitle: string;
  badge?: string;
  url?: string;
  details?: string;
  cover?: string;
}

export interface BookItem {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  status: "Reading" | "Up Next" | "Finished" | "Re-reading";
  genre?: string;
  year?: number | string;
  isbn?: string;
  cover?: string;
  url?: string;
  note?: string;
  progress?: number;
}

export interface CurrentlyConfig {
  lastUpdated: string;
  items: CurrentlyItem[];
  books?: BookItem[];
}

export interface PersonalInfo {
  name: string;
  initials: string;
  headline: string;
  subline: string;
  badge: string;
  location: string;
  education: {
    degree: string;
    honor: string;
    field: string;
  };
  about: {
    lead: string;
    paragraphs: string[];
  };
  contact: {
    email: string;
    phone?: string;
    location: string;
    socials: SocialLink[];
  };
  cv: {
    fileName: string;
    downloadUrl: string;
    lastUpdated: string;
  };
  currently?: CurrentlyConfig;
}
export const personalData: PersonalInfo = {
  name: "Saviour Bassey",
  initials: "SB",
  headline: "I build systems, then make them make sense.",
  subline:
    "First-Class CS graduate with real infrastructure experience and a track record of shaping technical work — from network operations to product interfaces — into something usable.",
  badge: "Available for NYSC / Roles · Lagos",
  location: "Lagos, Nigeria",
  education: {
    degree: "B.Sc. Computer Science",
    honor: "First Class Honours",
    field: "Computer Science & Systems Infrastructure",
  },
  about: {
    lead: "Bridging the gap between front-line infrastructure and usable product design.",
    paragraphs: [
      "I'm a computer scientist and systems engineer who works at the intersection of infrastructure and usable product design — from configuring enterprise networks at TotalEnergies, to shaping the product thinking behind BayesVest's adaptive investment model, to leading design across GDG Babcock's flagship initiatives. I'm currently targeting internship and NYSC placement in Lagos across technology, fintech, and infrastructure — bringing operational rigor and a habit of making complex systems make sense.",
    ],
  },
  contact: {
    email: "basseysaviour230@gmail.com",
    phone: "+234 906 723 5713",
    location: "Lagos, Nigeria",
    socials: [
      {
        label: "GitHub",
        url: "https://github.com/Bassey-Saviour",
        icon: "github",
        isExternal: true,
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/saviour-bassey-323061330",
        icon: "linkedin",
        isExternal: true,
      },
      {
        label: "Email",
        url: "mailto:basseysaviour230@gmail.com",
        icon: "mail",
      },
    ],
  },
  cv: {
    fileName: "Saviour_Bassey_CV.pdf",
    downloadUrl: "/Saviour_Bassey_CV.pdf",
    lastUpdated: "2026",
  },
  currently: {
    lastUpdated: "Sept 2026",
    items: [
      {
        id: "listening",
        category: "Listening",
        title: "Shivers",
        subtitle: "Ed Sheeran",
        badge: "= (Equals)",
        url: "https://open.spotify.com",
        cover: "/rotation/higher.svg",
      },
      {
        id: "reading",
        category: "Reading",
        title: "The Kremlin Conspiracy",
        subtitle: "A Novel",
        badge: "Joel C. Rosenberg",
        cover: "/rotation/designing-data.svg",
      },
      {
        id: "building",
        category: "Building",
        title: "NetProbe:Concurrent Network Probing Engine",
        subtitle:
          "Building a reliable, efficient tool for discovering hosts and testing network services.",
        badge: "In Active Development",
        details:
          "A Python-based engineering project focused on understanding and implementing network probing, TCP connectivity checks, timeouts, and concurrency. The goal is to build a tool that can efficiently probe multiple hosts, handle failures reliably, and measure its own performance and resource usage. Along the way, we'll explore networking fundamentals, asynchronous/concurrent programming, system constraints, testing, and benchmarking.",
        url: "https://github.com/Bassey-Saviour/NetProbe",
      },
      {
        id: "exploring",
        category: "Exploring",
        title: "Wireshark & Packet Tracing",
        subtitle: "Low-level protocol analysis & BGP routing mechanics",
        badge: "Deep Dive",
        details:
          "Hands-on analysis from Cisco switches to remote core gateways",
      },
    ],
    books: [
      {
        id: "kremlin-conspiracy",
        title: "The Kremlin Conspiracy",
        subtitle: "A Novel",
        author: "Joel C. Rosenberg",
        status: "Reading",
        genre: "Political Thriller",
        year: 2018,
        isbn: "978-1496406170",
        url: "https://www.goodreads.com/book/show/35783440-the-kremlin-conspiracy",
        note: "Fast-paced geopolitics and intelligence tradecraft.",
      },
      {
        id: "essentialism",
        title: "Essentialism",
        subtitle: "The Disciplined Pursuit of Less",
        author: "Greg McKeown",
        status: "Reading",
        genre: "Productivity & Self-Improvement",
        year: 2014,
        isbn: "978-0804137386",
        url: "https://www.goodreads.com/book/show/18149206-essentialism",
        note: "It is better to be happy than right.",
      },
    ],
  },
};
