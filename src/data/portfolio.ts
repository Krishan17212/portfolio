// Portfolio content

export type ProjectType = "client" | "fullstack" | "frontend";

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  // Extra filters it also shows under
  alsoIn?: ProjectType[];
  year: number;
  // null shows a placeholder
  image: string | null;
  imageDark?: string;
  featured?: boolean;
  status?: string;
  summary: string;
  // Popup details
  tagline?: string;
  facts?: { label: string; value: string }[];
  about?: string[];
  story?: { title: string; text: string };
  // Steps for the "How it works" diagram
  flow?: string[];
  // Private client work: no code or live link, shown as a case study
  caseStudy?: boolean;
  // Shown on the image when it's not a real screenshot
  imageNote?: string;
  built: string[];
  stack: string[];
  live: string | null;
  code: string | null;
  note?: string;
}

export interface Experience {
  when: string;
  role: string;
  company: string;
  points: string[];
  stack: string[];
  // false hides it
  confirmed: boolean;
}

export const PROFILE = {
  name: "Krishan Kumar",
  role: "JavaScript Developer",
  short:
    "5+ years turning designs into pixel-perfect, fully working websites. Now growing into backend engineering.",
  rotating: ["React", "Next.js", "TypeScript", "HubSpot", "Node.js"],
  available: true,
  siteUrl: "https://portfolio-krishan-kumars-projects.vercel.app",
};

export const LINKS = {
  github: "https://github.com/Krishan17212",
  linkedin: "https://www.linkedin.com/in/krishan-kumar04/",
  instagram: "https://www.instagram.com/kkprabhakar1008/",
};

// Resume PDF hosted on UploadThing, set to null to link LinkedIn instead
export const RESUME_PDF: string | null =
  "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4A1TOABJt2KwXYzJcvAekdjRqPH8uSy1l0tLhW";
export const RESUME = RESUME_PDF
  ? { href: RESUME_PDF, label: "Resume", download: true }
  : { href: LINKS.linkedin, label: "Resume", download: false };

export const NAV = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "hubspot", label: "HubSpot" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const STATS = [
  { value: 5, suffix: "+", label: "years building for the web" },
  { value: 3, suffix: "", label: "client sites I shipped, still live" },
  { value: 11, suffix: "", label: "public repos on GitHub", live: true },
];

// About section (from LinkedIn)
export const ABOUT = [
  "I'm a **JavaScript developer** with **5+ years** of experience building web interfaces, taking client projects from scratch to **pixel-perfect, fully working websites** from Figma, Adobe XD and PSD designs.",
  "My core stack is **React, Next.js and TypeScript**. Today I'm a **Senior HubSpot CMS Specialist at OneMetric**, building themes and modules, customer portals, CRM UI cards, custom-coded workflows, serverless functions and full-stack apps on the HubSpot APIs.",
  "On the **backend** I build REST APIs with Node.js and Express on PostgreSQL and MongoDB, using Prisma, NeonDB and Supabase. Next up: Redis, Docker and CI/CD, with a focus on clean architecture, auth and scalable API design.",
];

export const OFF_THE_CLOCK = [
  { emoji: "☕", label: "Tea drinker" },
  { emoji: "🎮", label: "Video games" },
  { emoji: "📡", label: "Keeping up with new tech" },
];

export const EXPERIENCE: Experience[] = [
  {
    when: "Mar 2024 — Now",
    role: "Senior HubSpot CMS Specialist",
    company: "OneMetric (formerly Growtomation)",
    points: [
      "Custom HubSpot themes, modules and reusable components, plus customer portals and custom dashboards",
      "Custom UI cards and CRM extensions, working with CRM objects, properties and associations",
      "Workflows, custom-coded workflows and serverless functions for custom business logic",
      "Full-stack apps and integrations on the HubSpot APIs, with Node.js, Express, PostgreSQL, MongoDB and Prisma",
    ],
    stack: [
      "HubSpot CMS",
      "HubSpot CRM",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Supabase",
    ],
    confirmed: true,
  },
  {
    when: "May 2021 — Jan 2024",
    role: "Front End Developer",
    company: "Prodigitas",
    points: [
      "Built HubSpot themes, modules and email templates for agency clients",
      "Turned Figma and Adobe XD designs into responsive sites (SciShield, Dare to be Different)",
      "Built landing pages in React",
    ],
    stack: ["HubL", "HubDB", "React", "SCSS"],
    confirmed: true,
  },
  {
    when: "Mar 2020 — Dec 2020",
    role: "HubSpot Developer",
    company: "The WebPlant",
    points: ["Built client websites on HubSpot CMS and CRM"],
    stack: ["HubSpot CMS", "HTML", "CSS", "JavaScript"],
    confirmed: true,
  },
];

export const PROJECTS: Project[] = [
  {
    id: "weatherlens",
    name: "WeatherLens",
    type: "frontend",
    year: 2026,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4A0XNzTeaZudaEvpcI8WbntHk4o6YV5rKGL1wM",
    imageDark: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4AnTajLJuBE2QrqiMKly4APNpIxZRegU5buVG8",
    summary:
      "A weather app whose whole sky reacts to the conditions, with hourly and rain charts and smart city search.",
    tagline: "The sky on screen changes with the sky outside.",
    facts: [
      { label: "Scenes", value: "7 animated skies" },
      { label: "Charts", value: "Hourly + rain" },
      { label: "Theme", value: "Follows the weather" },
    ],
    about: [
      "WeatherLens started as a small weather app I made in 2024 and I rebuilt it from scratch in TypeScript. Search any city (or use your location) and the whole page turns into that city's sky: sunny, cloudy, rain, snow, storm, fog or a clear night, with drifting clouds, falling rain and twinkling stars.",
      "Below the sky you get the current conditions, an hourly temperature curve, a rain chart for the next five days, wind, humidity, visibility, pressure and a sunrise to sunset arc. Times are shown in the city's own timezone, so Tokyo at night looks like night even when it's noon in Delhi.",
      "The theme can follow the weather on its own: bright for a sunny afternoon, dark for a night sky. Or you pick light or dark yourself.",
    ],
    story: {
      title: "The tricky part",
      text: "Making a canvas full of rain drops and a Motion animated sky feel smooth on a phone. The particles run on one canvas, the charts are lazy loaded so the first paint is fast, and everything calms down for people who turn on reduced motion.",
    },
    built: [
      "Animated skies for 7 conditions (Motion + canvas particles)",
      "Hourly temperature and 5-day rain charts with Recharts, lazy-loaded",
      "Debounced city search with keyboard-accessible suggestions",
      "Auto light/dark theme that follows the weather",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Motion",
      "Recharts",
      "React Query",
    ],
    live: "https://weather-app-sigma-virid-45.vercel.app/",
    code: "https://github.com/Krishan17212/weather-app",
  },
  {
    id: "flagship",
    name: "Flagship Publishing",
    type: "client",
    alsoIn: ["fullstack"],
    year: 2026,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4AJMMCOBsNjOxavsVh4SIkW1r7oiCqHuA5z82n",
    imageNote: "Illustration · sample data",
    caseStudy: true,
    summary:
      "One Sanity Studio that runs several magazine websites, each with its own domain, theme, pages, blogs and Shopify shop.",
    tagline: "One CMS, many magazines, each with its own look.",
    facts: [
      { label: "Client", value: "Flagship Publishing" },
      { label: "My role", value: "Frontend + CMS" },
      { label: "Timeline", value: "Dec 2025 \u2013 Feb 2026" },
      { label: "Page modules", value: "35+" },
      { label: "Sites", value: "Multi-domain" },
    ],
    about: [
      "Flagship Publishing runs several magazine and travel websites: current issues, reader favourites, activities, real estate, travel guides and blogs. The goal was one platform for all of them: one Sanity Studio where the editors manage every site, and one Next.js app that serves them all.",
      "When someone opens a magazine's domain, the app looks up that site in Sanity and loads its header, footer, logo, favicon, SEO and theme. Editors pick each site's colours and Google fonts in the studio, and they're applied as CSS variables when the page renders. Adding a new magazine means adding a new site in the studio, not a new codebase.",
      "Pages are built from more than 35 modules: banners, current issue, galleries, FAQ, team, stats, forms, Shopify product listings and more. Editors stack them in any order and see their changes live on the site before publishing. Each site can also have several blogs, with post pages, a table of contents, share buttons and load more.",
    ],
    flow: [
      "A visitor opens one of the magazine domains",
      "Next.js finds the site in Sanity by its domain",
      "Theme, header, footer and SEO load for that site",
      "The page's modules render in the order editors set",
      "Products come live from the Shopify Storefront API",
    ],
    story: {
      title: "The tricky part",
      text: "Making every site look like itself from one codebase. The theme is fetched with the page on the server and written into the root layout as CSS variables, so each domain shows its own colours and fonts on the first paint with no flash of a default theme. The same GROQ queries serve every site, filtered by the domain of the request.",
    },
    built: [
      "Next.js app setup and Sanity data fetching with GROQ",
      "Most of the page modules, as Sanity schemas and React components",
      "Per-site theme settings: colours and Google fonts as CSS variables",
      "Blog listing and post pages with table of contents and sharing",
      "FAQ, collections and contact pages, forms with React Hook Form + Zod",
      "Responsive header with nested menus",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Sanity",
      "GROQ",
      "Tailwind",
      "Shopify API",
      "Motion",
    ],
    live: null,
    code: null,
  },
  {
    id: "birdcreek",
    name: "Birdcreek Crew Scheduler",
    type: "client",
    alsoIn: ["fullstack"],
    year: 2025,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4AXFfZENQ7HCeqVizhswQu1Zm02MIcOpaGRAoE",
    imageNote: "Illustration · sample data",
    caseStudy: true,
    summary:
      "A crew scheduling app for a roofing company, built on HubSpot so jobs, deals and customers live in one place.",
    tagline: "Roofing jobs planned by crew, saved straight into HubSpot.",
    facts: [
      { label: "Client", value: "Birdcreek Roofing" },
      { label: "My role", value: "Frontend + HubSpot API" },
      { label: "Timeline", value: "May \u2013 Nov 2025" },
      { label: "Replaced", value: "TeamUp" },
      { label: "Runs in", value: "Web + HubSpot CRM" },
    ],
    about: [
      "Birdcreek Roofing planned their crews in TeamUp, a separate calendar, while their deals and customers lived in HubSpot. They wanted one place for both. I built a scheduler that runs as its own web app and also inside the HubSpot CRM as an embedded view.",
      "The office sees every crew as a row and every job as a block on a timeline, by day, week or month. Creating or editing a job opens a form with the deal, date, time, duration, location, crew, area, job type, tags and crew instructions. On save, the job is stored in a custom HubSpot object and linked to its deal and contact, so sales and the office see the same data.",
      "The dropdown options (crews, areas, job types, tags) are read from HubSpot's property settings, so the client can add a new crew or job type in HubSpot and it shows up in the app without a developer. Sign-in uses Firebase, and only people who already exist as HubSpot contacts can sign up.",
    ],
    flow: [
      "Office user signs in with Firebase",
      "Jobs load from a custom HubSpot object",
      "Crews and job types come from HubSpot properties",
      "Saving a job writes it to HubSpot",
      "The job is linked to its deal and contact",
    ],
    story: {
      title: "The tricky part",
      text: "Keeping the calendar and HubSpot in step. A save writes the job to HubSpot, creates the links to the deal and contact with the associations API, then updates the Redux store, so the timeline changes at once without reloading every job. All HubSpot calls go through a small proxy server instead of straight from the browser.",
    },
    built: [
      "Firebase sign-in and sign-up, limited to existing HubSpot contacts",
      "Bryntum Scheduler Pro, with crew rows loaded from HubSpot",
      "Loading jobs from a custom HubSpot object into Redux",
      "Create and update job forms (Formik + Yup) that save to HubSpot",
      "Linking each job to its deal and contact (associations v4)",
      "Dropdowns that read their options from HubSpot properties",
    ],
    stack: [
      "React",
      "Redux Toolkit",
      "HubSpot CRM API",
      "Bryntum",
      "Firebase",
      "Vite",
      "Tailwind",
    ],
    live: null,
    code: null,
  },
  {
    id: "taskflow",
    name: "Taskflow",
    type: "fullstack",
    year: 2026,
    image: "/projects/taskflow.jpg",
    imageDark: "/projects/taskflow-dark.jpg",
    summary:
      "A calm kanban board for your own tasks. Sign in, add tasks and drag them from yet to start to completed.",
    tagline: "Plan it. Drag it. Get it done.",
    facts: [
      { label: "Columns", value: "4 status lanes" },
      { label: "Database", value: "Neon Postgres" },
      { label: "Theme", value: "Soft UI, light + dark" },
    ],
    about: [
      "Taskflow is a kanban todo app I built on Next.js 16. You sign in with Clerk and get your own board with four columns: Yet to start, In progress, Pending and Completed. Drag cards between columns or reorder them inside one, and if you change the status in the details panel the card moves on the board too.",
      "Open any card to set a priority, labels and a due date, write notes and tick off a checklist. The sidebar has views for today, upcoming and overdue plus label filters, the top bar has search (press / to jump to it) and a priority filter, and a stats row with a progress ring shows how your week is going.",
      "It has a soft neumorphic look in light and dark and works on a phone too. Everything runs inside Next.js: server actions talk to Neon Postgres through Prisma, so it deploys to Vercel as one app with no separate backend.",
    ],
    flow: [
      "User signs in with Clerk",
      "The board loads that user's tasks from Neon",
      "Dragging a card updates the board at once",
      "A server action saves the new status and position",
      "If the save fails, the card goes back",
    ],
    story: {
      title: "The tricky part",
      text: "Keeping drag and drop fast without losing data. The card moves on screen straight away, then a server action saves its new column and position. The position is picked between its two neighbours, so only one row is updated, and if the save fails the board rolls back and shows a toast.",
    },
    built: [
      "Clerk login, with /board protected in the proxy",
      "Prisma schema and server actions, all checked with zod and scoped to the user",
      "Drag between columns and reorder inside one with dnd-kit",
      "Task sheet with status, priority, labels, due date and checklist",
      "Sidebar views, label filters, search with a / shortcut",
      "Vitest tests for the date helpers, stats and validations",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Neon",
      "Clerk",
      "dnd-kit",
      "shadcn/ui",
    ],
    live: "https://taskflow-three-xi-38.vercel.app/",
    code: "https://github.com/Krishan17212/taskflow",
  },
  {
    id: "evento",
    name: "Evento",
    type: "fullstack",
    year: 2026,
    image: null,
    status: "In progress",
    summary:
      "An events platform: sign in, create events with images, browse them and buy tickets.",
    tagline: "Find an event, book a seat, show a QR code at the door.",
    facts: [
      { label: "Payments", value: "Stripe checkout" },
      { label: "Tickets", value: "QR codes" },
      { label: "Status", value: "Being rebuilt" },
    ],
    about: [
      "Evento is an events platform with two sides. Guests browse events, filter by category, date and price, buy tickets with Stripe and get a QR ticket. Hosts create events with a cover image, ticket types and a schedule, then sell tickets from the same app.",
      "The first version used MongoDB and a Clerk webhook. I'm rebuilding it on Next.js 16, Neon Postgres and Prisma with promo codes, refunds, an organizer dashboard with sales charts, CSV export of orders and door check-in with the phone camera. The new version goes live once it's done.",
    ],
    story: {
      title: "The tricky part",
      text: "Keeping orders correct when payment happens on Stripe's side. The order is only marked paid once Stripe confirms it, free tickets skip Stripe completely, and a refund puts the seat back on sale.",
    },
    built: [
      "Clerk auth with a webhook that syncs users to MongoDB",
      "Server actions for events, categories and orders",
      "Stripe checkout for tickets",
      "Image uploads with UploadThing",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "Clerk", "Stripe", "shadcn/ui"],
    live: null,
    code: "https://github.com/Krishan17212/evento_app",
  },
  {
    id: "tata",
    name: "Tata Communications",
    type: "client",
    year: 2025,
    image: "/projects/tata.jpg",
    summary:
      "The whole Tata Communications website, built from scratch on HubSpot, with sign-up and sign-in on Firebase.",
    tagline: "A global enterprise site on HubSpot, with its own sign-in.",
    facts: [
      { label: "Client", value: "Tata Communications" },
      { label: "Platform", value: "HubSpot CMS" },
      { label: "Auth", value: "Firebase" },
      { label: "Scope", value: "Whole site, from scratch" },
      { label: "Status", value: "In production" },
    ],
    about: [
      "Tata Communications sells network, cloud, cyber security, customer interaction and IoT services to large enterprises. We built their website at OneMetric: the whole thing, from scratch, on HubSpot CMS.",
      "It's a big site — products, solutions, industries, resources, partners and company sections, each with its own kind of page. Everything is built as HubSpot theme modules, so their marketing team can put new pages together and reorder sections without a developer.",
      "We also added authentication with Firebase, so visitors can create an account and sign in on the site itself.",
    ],
    story: {
      title: "The tricky part",
      text: "HubSpot has no account system of its own for this, so sign-up and sign-in run on Firebase Authentication, called from the HubSpot pages.",
    },
    built: [
      "The complete site, from scratch, on HubSpot CMS",
      "Theme modules the marketing team builds pages with",
      "Sign-up and sign-in on Firebase Authentication",
    ],
    stack: ["HubSpot CMS", "HubL", "Firebase Auth", "JavaScript"],
    live: "https://www.tatacommunications.com/",
    code: null,
  },
  {
    id: "scishield",
    name: "SciShield",
    type: "client",
    year: 2023,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4AujSH7BE0naNcb8GlvgdUTZioXKwOxsFR914y",
    summary:
      "A Prodigitas client: pages arrived continuously as Figma designs, and I built, tested and shipped each one.",
    tagline: "Figma in, tested pages out, again and again.",
    facts: [
      { label: "Client", value: "Via Prodigitas" },
      { label: "Process", value: "Design \u2192 build \u2192 QA" },
      { label: "Status", value: "In production" },
    ],
    about: [
      "SciShield was a client of Prodigitas. New pages kept coming in as Figma designs, and my job was to turn each one into a working HubSpot page, test it and ship it.",
      "I built reusable HubL modules backed by HubDB, so later pages could reuse what earlier pages already had. That made each new design faster to build than the last.",
    ],
    story: {
      title: "The tricky part",
      text: "Keeping a steady pace while designs kept arriving. Reusable modules meant most new pages were mostly putting existing parts together, so the time went into the new parts and the testing.",
    },
    built: [
      "A continuous design → build → QA cycle",
      "Reusable HubL modules backed by HubDB",
    ],
    stack: ["HubL", "HubDB", "Figma"],
    live: "https://www.scishield.com/",
    code: null,
  },
  {
    id: "filmflow",
    name: "FilmFlow",
    type: "fullstack",
    year: 2026,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4APOsuVW3Rh2tbs05IXzTf9MgdO7Uy8oHqCuwB",
    featured: true,
    summary:
      "Browse movies and TV, see where they stream in India, and keep your own library with likes, lists and comments.",
    tagline: "Your own movie corner: watch where it streams, save it, talk about it.",
    facts: [
      { label: "Accounts", value: "Clerk login" },
      { label: "Data", value: "Neon + Prisma" },
      { label: "Admin", value: "Live dashboard" },
    ],
    about: [
      "FilmFlow started in 2023 as a React app for browsing movies. I rebuilt it from scratch on Next.js 16 so it's now a real product: you sign in, and everything you do is saved to your account.",
      "Browse trending titles, explore by genre, year, language and streaming service, and open any movie or show to see the cast, trailer and where it streams in India. Like titles, keep a watchlist, mark what you've watched with a rating and a note, make public or private lists, and talk about it in the comments (spoilers stay blurred until you tap).",
      "Your profile shows hours watched, average rating and top genres. As the admin I get a dashboard with total and active users, signups and activity charts, the most liked titles, a users table and a queue for hiding or deleting comments.",
    ],
    story: {
      title: "The tricky part",
      text: "Doing it all on free plans. The TMDB key only lives on the server and responses are cached, and since Clerk webhooks need a paid plan, users are saved on their first visit and kept in sync when the admin opens the users page.",
    },
    built: [
      "Accounts with likes, watchlist, ratings and lists",
      "Comments with replies and an admin dashboard",
      "Where to watch in India, from TMDB",
    ],
    stack: ["Next.js", "TypeScript", "Clerk", "Prisma", "Neon", "TMDB API"],
    live: "https://filmflow-rho.vercel.app/",
    code: "https://github.com/Krishan17212/filmflow",
  },
  {
    id: "dtbd",
    name: "Dare to be Different",
    type: "client",
    year: 2022,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4Ae2BMQP6wRKvtqp0LyY61iWFgJ9VuBhjacCN7",
    summary:
      "Built from scratch on a HubSpot theme boilerplate, from Adobe XD designs to a responsive site.",
    tagline: "From Adobe XD files to a full HubSpot theme.",
    facts: [
      { label: "Built", value: "From scratch" },
      { label: "Design", value: "Adobe XD" },
      { label: "Status", value: "In production" },
    ],
    about: [
      "Dare to be Different is an outdoor brand site. I built it from scratch on a HubSpot theme boilerplate, starting from the Adobe XD designs.",
      "Every page was made responsive across phones, tablets and desktops, with HubL templates and HubDB where the content needed to be easy to update.",
    ],
    story: {
      title: "The tricky part",
      text: "Turning static XD artboards into a theme that still looks right on screen sizes the designs never showed.",
    },
    built: [
      "A theme built from a boilerplate",
      "Adobe XD → responsive, multi-device pages",
    ],
    stack: ["HubL", "HubDB", "Adobe XD"],
    live: "https://www.dtbdoutdoor.eu/en/",
    code: null,
  },
  {
    id: "metaverse",
    name: "Metaverse",
    type: "frontend",
    year: 2024,
    image: "https://q6zujob1xb.ufs.sh/f/K9rJhiG80V4AdIdlhQSPDzGWsCaIUfpNSwj50x7BOvTXRJkF",
    summary: "A fully responsive, animated landing page.",
    tagline: "A landing page where everything moves as you scroll.",
    facts: [
      { label: "Motion", value: "Framer Motion" },
      { label: "Layout", value: "Fully responsive" },
      { label: "Type", value: "Landing page" },
    ],
    about: [
      "Metaverse is an animated landing page I built to practise motion design on the web. Sections slide, fade and stagger in as you scroll, with text and images arriving in sequence.",
      "It's built with Next.js and Tailwind, and the layout adapts from large desktops down to small phones.",
    ],
    story: {
      title: "The tricky part",
      text: "Keeping a lot of animation from feeling busy. Each section gets one main movement and the timings are staggered so things arrive one after another.",
    },
    built: [
      "Scroll and entrance animations with Framer Motion",
      "Responsive layout in Tailwind",
    ],
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    live: "https://metaverse-drab-eta.vercel.app/",
    code: "https://github.com/Krishan17212/metaverse",
  },
];

export const PROJECT_FILTERS: { key: "all" | ProjectType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "client", label: "Client work" },
  { key: "fullstack", label: "Full-stack" },
  { key: "frontend", label: "Frontend" },
];

export const TYPE_LABEL: Record<ProjectType, string> = {
  client: "Client work",
  fullstack: "Full-stack",
  frontend: "Frontend",
};

// Smaller repos
export const MORE_REPOS = [
  {
    repo: "agentic-workspace",
    desc: "An AI-native workspace that helps you build faster",
    lang: "TypeScript",
  },
  {
    repo: "express-typescript",
    desc: "Type-safe REST API with Express and TypeScript",
    lang: "TypeScript",
  },
  {
    repo: "prisma-with-postgressql",
    desc: "Backend with Express, Prisma and PostgreSQL",
    lang: "JavaScript",
  },
  {
    repo: "file-explorer",
    desc: "VS Code style file explorer with nested folders in React",
    lang: "JavaScript",
  },
  {
    repo: "todo-app-firebase",
    desc: "Todo app in React with a Firebase backend",
    lang: "JavaScript",
  },
];

export const HUBSPOT = [
  {
    title: "Themes & modules",
    desc: "Custom HubSpot themes, modules and reusable components in HubL",
  },
  {
    title: "Pages & landing pages",
    desc: "Web pages and landing pages built on HubSpot CMS",
  },
  {
    title: "Customer portals",
    desc: "CMS + CRM portals and custom dashboards for clients",
  },
  {
    title: "UI cards & CRM extensions",
    desc: "Custom UI cards and extensions inside the HubSpot CRM",
  },
  {
    title: "Workflows",
    desc: "Workflows and custom-coded workflows for CRM automation",
  },
  {
    title: "Serverless functions",
    desc: "Custom business logic on HubSpot serverless functions",
  },
  {
    title: "API integrations",
    desc: "Full-stack apps and third-party platforms connected through HubSpot APIs, including a bypass server",
  },
  { title: "Custom forms", desc: "HubSpot forms with their own custom logic" },
  {
    title: "Email templates",
    desc: "Drag-and-drop and hand-coded HubSpot email templates",
  },
];

export const SKILLS: Record<string, string[]> = {
  Frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Bootstrap",
    "SCSS",
    "jQuery",
    "Redux Toolkit",
    "TanStack Query",
    "Motion",
  ],
  Backend: [
    "Node.js",
    "Express",
    "REST APIs",
    "Serverless functions",
    "PostgreSQL",
    "MongoDB",
    "Prisma",
    "NeonDB",
    "Supabase",
  ],
  "Learning now": [
    "Redis",
    "Docker",
    "CI/CD",
    "Clean architecture",
    "Scalable API design",
  ],
  HubSpot: [
    "HubSpot CMS",
    "HubSpot CRM",
    "HubL",
    "HubDB",
    "Workflows",
    "Custom-coded workflows",
    "UI cards",
    "HubSpot APIs",
    "Email templates",
  ],
  Design: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "PSD → HTML"],
  Tools: ["Git", "Vercel", "Clerk", "Stripe", "Third-party APIs"],
};
