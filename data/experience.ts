export interface SubItem {
  title: string;
  description: string;
  tag: string;
  link?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  title: string;
  dateRange: string;
  summary: string;
  highlights?: string[];
  subItems?: SubItem[];
  status?: string;
  tags?: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "totalenergies",
    company: "TotalEnergies Nigeria",
    title: "Telecommunications & Networking Intern",
    dateRange: "Jan–Jun 2025",
    summary:
      "Supported the telecommunications team across offices, conference rooms, and staff residences. Traced faults from the report to the data room, worked with a supervisor on switch and router access, and followed each issue through to resolution. The role also included employee onboarding, ISP escalation, and server maintenance work.",
    highlights: [
      "Configured and tested enterprise switches and routers with Cisco CLI for hundreds of end users.",
      "Investigated recurring faults affecting more than 50 KBR residents, then logged and escalated the patterns.",
      "Prepared incident and maintenance reports from infrastructure site visits.",
    ],
    tags: ["Cisco CLI", "PuTTY", "Switch & Router Config", "LAN/WAN Diagnostics", "Data Room Operations", "Server Deployment"],
  },
  {
    id: "excellium",
    company: "Excellium Business Limited",
    title: "Software Developer (NYSC)",
    dateRange: "Dec 2026–present",
    summary:
      "Joined the software team for my NYSC service year, building enterprise business applications and internal software tools.",
    tags: ["Enterprise Software", "Software Development", "ERP / CRM"],
  },
  {
    id: "gdg-babcock",
    company: "GDG Babcock",
    title: "Lead Product Designer",
    dateRange: "2025–2026",
    summary:
      "Led design for GDG Babcock, a university-wide developer community. Worked across Orbit, BIV Innovation Summit, Babcock 100, and the chapter's everyday event materials.",
    highlights: [
      "Directed design for Orbit, BIV Innovation Summit 2026, and Babcock 100.",
      "Set shared templates and visual guidelines for event branding, slide decks, and web portals.",
      "Mentored student designers and helped organize design handoffs across campus developer events.",
    ],
    subItems: [
      {
        title: "Orbit Tech Summit",
        description: "Visual identity, schedule experience, and responsive web platform for 3-day industry summit.",
        tag: "Event Branding · Web Design",
        link: "https://orbit.gdgbabcock.com/",
      },
      {
        title: "BIV Innovation Summit 2026",
        description: "Branding and digital presence for Babcock's 600+ attendee innovation launch with ₦50M+ fund.",
        tag: "Event Branding · Web Design",
        link: "https://www.babcockinnovation.com/summit",
      },
      {
        title: "Babcock 100",
        description: "Full UI/UX design for annual recognition portal documenting 100 standout student leaders.",
        tag: "Product Design",
        link: "https://babcock100.com/",
      },
    ],
    tags: ["Product Design", "Event Branding", "Web Design", "Design Systems", "Community Leadership"],
  },
  {
    id: "eventnav",
    company: "EventNav",
    title: "Co-Founder & COO",
    dateRange: "2025–present",
    status: "Development Paused",
    summary:
      "Co-founded EventNav and led day-to-day operations, product direction, feature priorities, and roadmap decisions. The project is paused, but the work built a practical habit of turning ambiguous ideas into decisions a small team could act on.",
    highlights: [
      "Scoped the MVP feature set and product structure around what a small team could realistically ship.",
      "Ran early user research and designed discovery, ticketing, and venue navigation flows in Figma.",
      "Kept team documentation and the feature backlog organized so everyone knew what was next.",
    ],
    tags: ["Product Strategy", "UI/UX Design", "Figma", "Feature Prioritization", "Operations Management"],
  },
  {
    id: "imprint",
    company: "Imprint Global",
    title: "Graphics Designer",
    dateRange: "May-Jul 2026",
    summary:
      "Designed digital and print materials for Imprint Global, including programme flyers, YouTube thumbnails, birthday graphics, and institutional branding.",
    highlights: [
      "Created event and service graphics tailored for both social feeds and print.",
      "Designed YouTube thumbnails, programme flyers, and Sunday presentation slides.",
      "Helped keep the ministry's look consistent across its weekly media and print campaigns.",
    ],
    tags: ["Figma", "Canva", "Graphics Design", "Youtube Thumbnails", "Promotional Flyers", "Design Systems"],
  },
];
