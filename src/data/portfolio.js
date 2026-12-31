// All site copy lives here. Edit this file to update the page.

export const links = {
  github: "https://github.com/Bethanydoescode",
  linkedin: "https://www.linkedin.com/in/bethanyvmills/",
  resume: `${import.meta.env.BASE_URL}Bethany-Mills-Resume.pdf`,
};

export const navItems = [
  { label: "AREA15", id: "area15" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

export const area15 = {
  url: "https://www.area15.com",
  image: "work/area15.webp",
  // Add a { value, label } entry here to show another number.
  stats: [
    { value: "$2.4M", label: "in ticket sales in the first six weeks" },
    { value: "30K+", label: "kiosk transactions per day" },
    { value: "2", label: "developers built it, and I'm one of them" },
    { value: "3", label: "ways to buy: web, kiosk, point of sale" },
  ],
  parts: [
    {
      title: "Web checkout",
      body: "Built the AREA15.com checkout, integrating Ticketure for tickets, Stripe for payments, and Auth0 for accounts.",
      tech: ["Next.js", "TypeScript", "Stripe", "Auth0"],
    },
    {
      title: "Self-service kiosks",
      body: "Co-built on-site kiosks with card readers, QR-code tickets, and sessions backed by Redis.",
      tech: ["Stripe Terminal", "Redis"],
    },
    {
      title: "Point of sale",
      body: "Co-built a separate app from the ground up for staff to scan and sell tickets.",
      tech: ["Next.js", "TypeScript"],
    },
    {
      title: "Serverless API",
      body: "Develop and maintain the REST API that links web, kiosks, lockers, and the employee portal to payments, CRM, and session data.",
      tech: ["AWS Lambda", "API Gateway"],
    },
  ],
  flow: {
    clients: ["Web", "Kiosks", "Lockers", "Employee portal"],
    api: ["API Gateway", "AWS Lambda"],
    services: ["Stripe", "HubSpot", "Redis"],
  },
  also: [
    {
      title: "AREA15.com rebuild",
      body: "Moved the site from WordPress to Next.js with Sanity as a headless CMS, hosted on Vercel.",
    },
    {
      title: "Event Hub",
      body: "Contributed to a guided form that runs about 20 API calls and replaced launching events by hand across several portals.",
    },
    {
      title: "Queueing and wayfinding",
      body: "Contributed to a real-time queueing dashboard and wayfinding kiosks.",
    },
  ],
};

export const experience = [
  {
    role: "Web Developer",
    company: "AREA15",
    place: "Las Vegas, NV",
    dates: "Jan 2026 – Present",
    points: [
      "Co-built the ticketing platform with one other developer and now maintain it in production.",
      "Work across the web checkout, kiosks, point of sale, and the serverless API behind them.",
    ],
  },
  {
    role: "Web Developer & Automation Engineer",
    company: "Webify Media Marketing",
    place: "Remote",
    dates: "Mar 2025 – Present",
    points: [
      "Build and maintain responsive, SEO-focused websites from client requirements.",
      "Integrate APIs and automation for lead capture, CRM sync, and analytics.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Monefi Financial Services",
    place: "Remote",
    dates: "Mar 2023 – Oct 2023",
    points: [
      "Developed C#/.NET APIs for business-critical financial workflows.",
      "Optimized SQL Server queries and stored procedures for speed and reliability.",
      "Built React features including filtering, pagination, and state-driven components.",
    ],
  },
];

export const projects = [
  {
    title: "Las Vegas Pain Institute",
    story: [
      { label: "Problem", text: "A pain management group with four clinics needed to move its website off WordPress." },
      { label: "What I built", text: "A Next.js site with a page for each clinic, an appointment form that asks which location patients prefer, and a script to move news posts from WordPress into Sanity." },
      { label: "Result", text: "Patients can find their nearest clinic and request an appointment online, and content can be updated without a code change." },
    ],
    tech: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS"],
    image: "work/pain-institute.webp",
    alt: "Las Vegas Pain Institute homepage with an aerial photo of the clinic",
    href: "https://www.lasvegaspaininstitutes.com",
    linkLabel: "Visit site",
  },
  {
    title: "Golf Villa Diamante",
    story: [
      { label: "Problem", text: "A 14-guest villa in Cabo San Lucas needed a website that turned visitors into direct bookings." },
      { label: "What I built", text: "A photo-heavy WordPress and WooCommerce site with calendar scheduling and Stripe payments." },
      { label: "Result", text: "The villa gets extra direct bookings through the site every month." },
    ],
    tech: ["WordPress", "WooCommerce", "Stripe"],
    image: "work/golf.webp",
    alt: "Golf Villa Diamante homepage with an aerial view of a lagoon",
    href: "https://golfvilladiamante.com",
    linkLabel: "Visit site",
  },
  {
    title: "Webify Media Marketing",
    story: [
      { label: "Problem", text: "Our agency's WordPress site needed a full rebuild." },
      { label: "What I built", text: "A new Next.js site with service pages, inquiry forms, a consultation page, and Sanity for content." },
      { label: "Result", text: "We can publish case studies and blog posts without touching code." },
    ],
    tech: ["Next.js", "TypeScript", "Sanity", "Vercel"],
    image: "work/webify.webp",
    alt: "Webify homepage with a client website shown on a desktop browser and a phone",
    href: "https://www.webifymediamarketing.com",
    linkLabel: "Visit site",
  },
  {
    // No image or link: the current vegastreehouse.com was built by someone else.
    title: "Vegas Treehouse (earlier site)",
    story: [
      { label: "Problem", text: "A Las Vegas dispensary needed its full menu online, with ordering that customers could finish themselves." },
      { label: "What I built", text: "A WordPress site with a Dutchie integration for menu sync, ordering, and checkout, plus performance and local SEO work." },
      { label: "Result", text: "Customers could browse the menu and place an order before they got to the store. The site has since been replaced." },
    ],
    tech: ["WordPress", "PHP", "Dutchie", "SEO"],
  },
];

export const skills = [
  {
    title: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "HTML/CSS", "Tailwind CSS", "styled-components"],
  },
  {
    title: "Backend and data",
    items: ["Node.js", "REST APIs", "C#/.NET Core", "SQL Server", "PostgreSQL", "Prisma", "Redis", "AWS Lambda"],
  },
  {
    title: "Integrations",
    items: ["Stripe", "Ticketure", "Auth0", "HubSpot", "Sanity", "Strapi", "Boomi", "Zapier", "n8n", "Workato"],
  },
  {
    title: "Practices",
    items: ["Git", "Docker", "GitHub Actions", "Azure DevOps", "Postman", "Agile/Scrum", "Claude Code", "Cursor", "Codex"],
  },
];

export const education = [
  { title: "B.S. in Biology", detail: "University of Tennessee at Chattanooga, 2019" },
  { title: "Full Stack Development Certificate", detail: "Sabio, 2023" },
];

export const certifications = [
  "Boomi Professional Developer",
  "Zapier Integration Developer",
  "n8n Level 2",
  "Workato Pro III",
];
