/**
 * Shared editorial content for the homepage, About and Process pages.
 * No statistics, client counts or claims — only what I do and how I work.
 */

export const capabilities = [
  { title: "Website Development", text: "Business, corporate and portfolio sites built to load fast and read clearly.", icon: "Globe" },
  { title: "Full Stack Development", text: "Front end, back end, APIs and databases — one developer across the whole stack.", icon: "Layers" },
  { title: "E-commerce Solutions", text: "Catalogues, carts, checkout and order management you can run yourself.", icon: "ShoppingBag" },
  { title: "Custom Web Applications", text: "Dashboards, CRMs and internal tools shaped around how your business works.", icon: "LayoutDashboard" },
  { title: "Booking Systems", text: "Appointments, rooms and events with real availability and confirmations.", icon: "CalendarCheck" },
  { title: "Website Modernization", text: "Redesigns and migrations to React and Next.js without losing what already works.", icon: "RefreshCw" },
];

export const reasons = [
  { title: "Direct communication", text: "You talk to the person writing your code. No account managers, no hand-offs, no lost context." },
  { title: "Modern technology", text: "React, Next.js and Node.js — a current, well-supported stack that other developers can pick up later." },
  { title: "Responsive-first", text: "Layouts are designed for phones from the start, then expanded for tablets and desktops." },
  { title: "Performance-conscious", text: "Optimised images, lean JavaScript and server rendering, measured against Core Web Vitals." },
  { title: "SEO-friendly architecture", text: "Semantic HTML, clean URLs, metadata and structured data built in rather than bolted on." },
  { title: "Built to grow", text: "Clear code structure and data models that leave room for the features you'll want next year." },
  { title: "Reliable delivery", text: "Agreed scope, visible milestones and honest updates when something needs a decision." },
  { title: "Ongoing support", text: "Optional maintenance after launch for fixes, updates and new features." },
];

export const industries = [
  { name: "Real Estate", text: "Property listings, search filters, agent profiles and enquiry management.", image: "modernHouseDusk" },
  { name: "Healthcare", text: "Clinic websites, doctor profiles and online appointment booking.", image: "hospitalReception" },
  { name: "Hospitality", text: "Hotel and restaurant sites with room discovery and direct booking.", image: "poolDeck" },
  { name: "Education", text: "Course platforms, student dashboards and institute websites.", image: "onlineLesson" },
  { name: "Construction", text: "Corporate sites with project portfolios, services and tender enquiries.", image: "constructionTeam" },
  { name: "E-commerce", text: "Online stores with product management, payments and order tracking.", image: "shopFront" },
  { name: "Professional Services", text: "Websites for consultants, agencies, lawyers and accountants that build trust.", image: "handshake" },
  { name: "Startups & Small Businesses", text: "MVPs, landing pages and first products built to validate and grow.", image: "startupLoft" },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery & Requirements",
    short: "Understand the business, the users and what success looks like.",
    text: "We start with a conversation about your business, your customers and the problem the project should solve. I ask a lot of questions — about goals, content, integrations, deadlines and budget — and summarise everything in writing so we agree on the same picture.",
    deliverables: ["Requirements summary", "Scope and priorities", "Written estimate"],
    image: "writingNotes",
  },
  {
    number: "02",
    title: "Planning & Strategy",
    short: "Turn requirements into a sitemap, features and a realistic plan.",
    text: "I turn the requirements into a sitemap or feature list, choose the right technical approach, and break the work into milestones. This is where we decide what goes into the first launch and what can wait.",
    deliverables: ["Sitemap or feature map", "Technical approach", "Milestone timeline"],
    image: "stickyPlanning",
  },
  {
    number: "03",
    title: "UI/UX Design",
    short: "Wireframes and visual design built around real content.",
    text: "Layouts start as wireframes to get structure right, then become visual designs for key pages. You review them on desktop and mobile before development starts, so changes are cheap and quick.",
    deliverables: ["Wireframes", "Visual design for key pages", "Responsive previews"],
    image: "deskPlanning",
  },
  {
    number: "04",
    title: "Development",
    short: "Clean, component-based code with regular previews.",
    text: "I build the front end and back end in small, reviewable pieces. You get a private preview link that updates as work progresses, so you can see real progress rather than waiting for a big reveal.",
    deliverables: ["Live preview link", "Front end & back end", "CMS or admin setup"],
    image: "developerDesk",
  },
  {
    number: "05",
    title: "Testing & Quality Assurance",
    short: "Check devices, forms, speed, accessibility and SEO basics.",
    text: "Before launch I test across browsers and screen sizes, check every form and integration, review accessibility and run performance and SEO audits. Issues are fixed before anything goes live.",
    deliverables: ["Cross-device testing", "Performance & SEO audit", "Fix list resolved"],
    image: "checklist",
  },
  {
    number: "06",
    title: "Launch & Support",
    short: "Deploy, hand over, and stay available after go-live.",
    text: "I handle deployment, domain and analytics setup, then hand over access and a short guide to managing your site. After launch I'm available for fixes and improvements, with optional ongoing maintenance.",
    deliverables: ["Deployment & domain setup", "Handover guide", "Post-launch support"],
    image: "brightDesk",
  },
];

export const skills = [
  {
    group: "Frontend",
    note: "Interfaces that are fast, accessible and pleasant to use.",
    items: ["JavaScript", "React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    group: "Backend",
    note: "The logic, data and integrations behind the interface.",
    items: ["Node.js", "Express.js", "REST APIs", "Authentication", "Backend integrations"],
  },
  {
    group: "Database",
    note: "Data models designed around how the business actually works.",
    items: ["MongoDB", "Mongoose"],
  },
  {
    group: "Platforms & Integrations",
    note: "Proven services I connect rather than rebuild.",
    items: ["Sanity CMS", "Cloudinary", "Stripe", "Google Calendar API"],
  },
  {
    group: "Tools & Deployment",
    note: "How code gets reviewed, shipped and kept running.",
    items: ["Git & GitHub", "Vercel", "Render", "SEO-friendly development"],
  },
];

export const principles = [
  { title: "Clarity over cleverness", text: "The best interface is the one nobody has to think about. I'd rather ship something simple that works than something impressive that confuses." },
  { title: "Build for the next person", text: "Readable code, sensible structure and documentation, so whoever touches the project next — me or someone else — can move quickly." },
  { title: "Performance is a feature", text: "Speed affects how people feel about a business. I treat load time and responsiveness as requirements, not nice-to-haves." },
  { title: "Honest scope", text: "I'll tell you what's realistic for your budget and timeline, and what I'd leave for later, before any work begins." },
];

/**
 * Professional journey — edit freely. Kept deliberately free of dates,
 * employers and figures; add your own specifics here.
 */
export const journey = [
  { title: "Learning by building", text: "I started out by building websites from scratch — HTML, CSS and JavaScript — and kept going because I enjoyed seeing ideas turn into something people could use." },
  { title: "Going full stack", text: "Frontend work led naturally to the back end: Node.js, Express, REST APIs, authentication and MongoDB. Understanding both sides changed how I design features." },
  { title: "Working professionally", text: "Today I work as a full stack developer, building frontend experiences, backend functionality, APIs and custom applications as part of a team." },
  { title: "Independent practice", text: "Alongside my role, I take on selected freelance projects for businesses, startups and individuals who want a developer they can talk to directly." },
];
