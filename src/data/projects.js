/**
 * PROJECTS
 * ─────────────────────────────────────────────────────────────
 * These are SELF-INITIATED CONCEPT PROJECTS — product ideas designed to show
 * how I approach different industries. They are not client work and they make
 * no claims about live URLs or business results.
 *
 * To add a real project later: copy one entry, set `status` to
 * "Client Project" (or "Personal Project"), fill in `liveUrl` / `repoUrl`,
 * and replace the images. Everything else on the site updates automatically.
 *
 * `mockup.variant` picks the coded interface preview shown on cards:
 *   listings | booking | store | hotel | dashboard | corporate | learning | events
 */

export const PROJECT_CATEGORIES = ["All", "Websites", "E-commerce", "Web Apps", "Booking"];

export const projects = [
  {
    slug: "estateflow",
    name: "EstateFlow",
    status: "Concept Project",
    category: "Websites",
    industry: "Real Estate",
    type: "Real Estate Website + Property Management",
    tagline: "Property discovery that feels as considered as the homes on it.",
    shortDescription:
      "A premium property discovery platform with fast search filters, rich listing pages and an enquiry inbox for the agency team.",
    overview: [
      "EstateFlow is a concept for a boutique real-estate agency that sells and lets high-end homes. Buyers expect a browsing experience as polished as the properties themselves, while the agency team needs a quick way to publish listings and respond to enquiries without touching code.",
      "The public site focuses on search and storytelling: large photography, clear key facts and a frictionless enquiry. Behind it, a small admin area lets agents manage listings, mark properties as sold or let, and track every enquiry in one place.",
    ],
    challenges: [
      "Listings carry a lot of data — price, area, bedrooms, amenities, location, status — and buyers want to filter by all of it without waiting for page reloads.",
      "Image-heavy pages can become slow on mobile data, which is where many first visits happen.",
      "Enquiries often arrive through scattered channels, so leads get missed or answered late.",
      "Non-technical staff need to add and update listings confidently.",
    ],
    solution: {
      summary:
        "A Next.js front end with server-rendered listing pages for search visibility, a URL-driven filter system so every search is shareable, and a lightweight admin backed by a REST API and MongoDB.",
      points: [
        "Filters stored in the URL, so a search can be bookmarked, shared or sent to a client.",
        "Responsive, lazy-loaded image galleries delivered through an image CDN such as Cloudinary.",
        "One enquiry inbox with status tracking (new, contacted, viewing booked, closed).",
        "Role-based admin access for agents and the agency owner.",
      ],
    },
    features: [
      { title: "Smart property search", text: "Filter by location, budget, property type, bedrooms and amenities with instant results." },
      { title: "Rich listing pages", text: "Gallery, floor-plan slot, key facts, map location and a sticky enquiry panel." },
      { title: "Enquiry management", text: "Every enquiry is stored with the listing it came from and a follow-up status." },
      { title: "Listing admin", text: "Create, edit, feature and archive properties with image uploads and validation." },
      { title: "Saved searches", text: "Buyers can save a search and come back to it without creating an account." },
      { title: "SEO-ready structure", text: "Clean URLs per property, unique metadata and structured data for listings." },
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Cloudinary"],
    heroImage: "villaPool",
    gallery: ["modernHouseDusk", "livingRoom", "whiteHousePalms"],
    services: ["website-development", "web-application-development"],
    mockup: { variant: "listings", brand: "EstateFlow", accent: "#2f5d50", tint: "#eef2ef" },
  },
  {
    slug: "medbook",
    name: "MedBook",
    status: "Concept Project",
    category: "Booking",
    industry: "Healthcare",
    type: "Appointment Booking Application",
    tagline: "Clinic scheduling without the phone queue.",
    shortDescription:
      "A doctor appointment platform with live availability, patient records, booking confirmations and a clinic-side schedule view.",
    overview: [
      "MedBook is a concept appointment system for small and mid-sized clinics. Patients choose a doctor, see real availability and book in a few taps; the clinic sees a clear daily schedule instead of a ringing phone and a paper diary.",
      "The focus is reliability and clarity: no double bookings, unambiguous confirmations and simple tools for reception staff to reschedule or cancel on a patient's behalf.",
    ],
    challenges: [
      "Each doctor has different working hours, breaks, leave days and appointment lengths.",
      "Two patients must never be able to book the same slot, even if they click at the same moment.",
      "Patients need confirmations and reminders they can trust, without the clinic sending them manually.",
      "Patient information must be handled carefully and only shown to the right staff.",
    ],
    solution: {
      summary:
        "A booking engine that generates slots from each doctor's availability rules, reserves a slot atomically at checkout, and sends automated email confirmations and reminders.",
      points: [
        "Availability rules per doctor (weekly hours, breaks, leave dates, slot length).",
        "Server-side slot locking so concurrent bookings cannot collide.",
        "Optional Google Calendar sync so doctors see appointments in the calendar they already use.",
        "Separate patient, reception and admin roles with protected routes.",
      ],
    },
    features: [
      { title: "Live availability", text: "Patients only ever see slots that are genuinely free." },
      { title: "Doctor profiles", text: "Specialities, consultation types and the next available appointment." },
      { title: "Reception dashboard", text: "Day and week views with quick reschedule, cancel and no-show actions." },
      { title: "Confirmations & reminders", text: "Automated emails on booking, change and the day before the visit." },
      { title: "Patient history", text: "Past and upcoming appointments for each patient, visible to authorised staff." },
      { title: "Calendar integration", text: "Two-way sync with Google Calendar through the Google Calendar API." },
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Google Calendar API", "Tailwind CSS"],
    heroImage: "clinicRoom",
    gallery: ["doctorPhone", "hospitalReception", "plannerOpen"],
    services: ["booking-systems", "web-application-development"],
    mockup: { variant: "booking", brand: "MedBook", accent: "#1d6fb8", tint: "#eef4fa" },
  },
  {
    slug: "shopora",
    name: "Shopora",
    status: "Concept Project",
    category: "E-commerce",
    industry: "E-commerce",
    type: "Online Store",
    tagline: "A storefront built around how people actually shop.",
    shortDescription:
      "A modern online store with product discovery, variants, cart, secure checkout and an order management back office.",
    overview: [
      "Shopora is a concept online store for a lifestyle brand selling accessories and audio products. The goal is a calm, fast storefront where products are easy to compare and checkout takes as few steps as possible.",
      "On the business side, the store owner gets a back office for products, stock and orders, so day-to-day running doesn't depend on a developer.",
    ],
    challenges: [
      "Products have variants (colour, size) that each affect price, stock and images.",
      "Checkout must be quick, trustworthy and work well on small screens.",
      "Stock and order status need to stay accurate across the storefront and the back office.",
      "Category pages must stay fast as the catalogue grows.",
    ],
    solution: {
      summary:
        "A Next.js storefront with server-rendered category and product pages, a persistent cart, Stripe-powered checkout and an admin for products and orders.",
      points: [
        "Variant-aware product model with per-variant stock and images.",
        "Hosted, PCI-compliant payment flow through Stripe Checkout, confirmed by webhooks.",
        "Order pipeline: paid → packed → shipped → delivered, with customer email updates.",
        "Cached category pages with on-demand revalidation when products change.",
      ],
    },
    features: [
      { title: "Product discovery", text: "Category filters, sorting and search that respond instantly." },
      { title: "Variants & stock", text: "Colour and size options with stock tracked for each combination." },
      { title: "Persistent cart", text: "The cart survives refreshes and returns, with live price totals." },
      { title: "Secure checkout", text: "Stripe Checkout with webhook confirmation before an order is marked paid." },
      { title: "Order management", text: "A back office to process, update and search orders." },
      { title: "Discount codes", text: "Percentage and fixed-amount codes with expiry dates and limits." },
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB", "Stripe", "Cloudinary"],
    heroImage: "boutique",
    gallery: ["headphonesProduct", "watchProduct", "sneakerProduct"],
    services: ["ecommerce-development"],
    mockup: { variant: "store", brand: "Shopora", accent: "#171717", tint: "#f4f1ec" },
  },
  {
    slug: "stayvista",
    name: "StayVista",
    status: "Concept Project",
    category: "Booking",
    industry: "Hospitality",
    type: "Hotel Booking Website",
    tagline: "Direct bookings for independent hotels.",
    shortDescription:
      "A hotel website with room discovery, date-based availability, booking requests and a reservations dashboard for staff.",
    overview: [
      "StayVista is a concept website for an independent boutique hotel that wants more direct bookings. The site sells the experience with strong photography, then makes checking dates and requesting a room simple.",
      "Staff manage rooms, rates and incoming reservations from a straightforward dashboard, with clear statuses so nothing slips through.",
    ],
    challenges: [
      "Availability depends on dates, room types and how many rooms of each type are free.",
      "Rates can change by season or weekend, and guests need to see the total clearly.",
      "Small hotel teams need a simple way to confirm, modify or decline requests.",
      "The site has to look premium while loading fast on mobile.",
    ],
    solution: {
      summary:
        "A date-range availability search on top of a room inventory model, with booking requests or instant booking depending on the hotel's preference.",
      points: [
        "Inventory per room type and date, so overbooking is prevented at the data level.",
        "Seasonal and weekend pricing rules with a clear nightly breakdown.",
        "Reservation dashboard with confirm, modify and decline actions plus guest emails.",
        "Optional deposit collection through Stripe.",
      ],
    },
    features: [
      { title: "Date-based search", text: "Pick dates and guests to see only rooms that are available." },
      { title: "Room pages", text: "Photos, amenities, occupancy and pricing for each room type." },
      { title: "Booking requests", text: "Guests request a stay; the hotel confirms with one click." },
      { title: "Rates & seasons", text: "Pricing rules for seasons, weekends and minimum stays." },
      { title: "Reservations dashboard", text: "Calendar and list views of arrivals, departures and requests." },
      { title: "Guest communication", text: "Automated emails for request received, confirmed and pre-arrival info." },
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Stripe", "Tailwind CSS"],
    heroImage: "resortDusk",
    gallery: ["hotelRoom", "poolDeck", "suiteBed"],
    services: ["booking-systems", "website-development"],
    mockup: { variant: "hotel", brand: "StayVista", accent: "#8a5a3c", tint: "#f6f0ea" },
  },
  {
    slug: "taskpilot",
    name: "TaskPilot",
    status: "Concept Project",
    category: "Web Apps",
    industry: "SaaS",
    type: "Management Dashboard",
    tagline: "A calm command centre for busy teams.",
    shortDescription:
      "A business management dashboard with authentication, task tracking, team analytics and role-based access control.",
    overview: [
      "TaskPilot is a concept SaaS dashboard for small teams that have outgrown spreadsheets but don't need a heavyweight project tool. It brings tasks, owners, deadlines and simple analytics into one clean interface.",
      "Underneath, it's designed like a real product: secure authentication, organisations with multiple members, roles and permissions, and an API that other tools could connect to.",
    ],
    challenges: [
      "Different people need different permissions — owners, managers and members.",
      "Dashboards must stay fast as data grows, without hiding important information.",
      "Data from different organisations must never mix.",
      "Analytics should answer real questions, not just decorate the screen.",
    ],
    solution: {
      summary:
        "A multi-tenant Next.js application with session-based authentication, role-based access checks on every API route, and aggregated analytics queries.",
      points: [
        "Organisation-scoped data model with access checks on the server.",
        "Owner, manager and member roles with clear permission boundaries.",
        "Task board and list views with filters, assignees, priorities and due dates.",
        "Weekly throughput, overdue work and workload-by-person analytics.",
      ],
    },
    features: [
      { title: "Authentication", text: "Secure sign-in, password reset and invite-only team onboarding." },
      { title: "Role-based access", text: "Permissions enforced on the server, not just hidden in the UI." },
      { title: "Task tracking", text: "Boards, lists, priorities, due dates, comments and activity history." },
      { title: "Team analytics", text: "Completed vs. created work, overdue tasks and workload distribution." },
      { title: "Notifications", text: "In-app and email notifications for assignments and approaching deadlines." },
      { title: "REST API", text: "A documented API so other tools can create and read tasks." },
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Mongoose", "REST APIs", "Tailwind CSS"],
    heroImage: "analyticsLaptop",
    gallery: ["analyticsDark", "chartsLaptop", "meetingLaptop"],
    services: ["web-application-development"],
    mockup: { variant: "dashboard", brand: "TaskPilot", accent: "#2742e0", tint: "#eef0fb" },
  },
  {
    slug: "buildsphere",
    name: "BuildSphere",
    status: "Concept Project",
    category: "Websites",
    industry: "Construction",
    type: "Corporate Website",
    tagline: "A construction company website that wins trust before the first call.",
    shortDescription:
      "A premium corporate website for a construction firm with services, a filterable project portfolio, company story and enquiry forms.",
    overview: [
      "BuildSphere is a concept corporate website for a construction and contracting company. Prospective clients and partners usually visit to check one thing: can this firm handle a project like mine? The site is structured to answer that quickly.",
      "Content is managed through a headless CMS so the team can publish new projects, update services and post news without a developer.",
    ],
    challenges: [
      "Construction work is visual, but large project photography can make pages heavy.",
      "Visitors range from homeowners to commercial developers and need different information.",
      "The company's credibility depends on showing real capability without overstating it.",
      "The team needs to update content regularly without breaking layouts.",
    ],
    solution: {
      summary:
        "A Next.js corporate site with Sanity CMS for content, a filterable project portfolio, and separate enquiry routes for residential and commercial work.",
      points: [
        "Structured CMS content types for projects, services and news.",
        "Portfolio filters by sector, project type and status.",
        "Responsive image pipeline with art-directed crops for mobile.",
        "Two enquiry forms that ask the right questions for each client type.",
      ],
    },
    features: [
      { title: "Services overview", text: "Clear pages for each service with scope, process and related projects." },
      { title: "Project portfolio", text: "Filterable case studies with galleries and key project facts." },
      { title: "Company story", text: "Team, values, safety approach and certifications slot (filled by the client)." },
      { title: "Enquiry forms", text: "Separate residential and commercial enquiry flows with validation." },
      { title: "CMS editing", text: "Sanity Studio for projects, services, news and site settings." },
      { title: "Local SEO structure", text: "Service pages and metadata ready for the regions the firm actually serves." },
    ],
    technologies: ["Next.js", "React", "Sanity CMS", "Tailwind CSS", "Vercel"],
    heroImage: "whiteFacade",
    gallery: ["constructionTeam", "constructionSite", "blueprints"],
    services: ["website-development", "website-redesign"],
    mockup: { variant: "corporate", brand: "BuildSphere", accent: "#c2551b", tint: "#f4efe8" },
  },
  {
    slug: "learnspace",
    name: "LearnSpace",
    status: "Concept Project",
    category: "Web Apps",
    industry: "Education",
    type: "Learning Platform",
    tagline: "Online courses with progress you can actually see.",
    shortDescription:
      "An online course platform with course discovery, enrolment, a student dashboard and lesson-by-lesson progress tracking.",
    overview: [
      "LearnSpace is a concept learning platform for an independent educator or training company. Students browse courses, enrol, and return to a personal dashboard that shows exactly where they left off.",
      "Instructors manage courses, modules and lessons, and can see how students progress through the material.",
    ],
    challenges: [
      "Course content is nested — courses, modules, lessons — and progress must be tracked at each level.",
      "Students should be able to resume instantly on any device.",
      "Paid and free courses need different access rules.",
      "Instructors need insight into where students drop off.",
    ],
    solution: {
      summary:
        "A Next.js platform with a structured course model, per-lesson progress records, protected lesson routes and an instructor dashboard.",
      points: [
        "Course → module → lesson structure with ordering and drafts.",
        "Progress saved per lesson and rolled up to module and course level.",
        "Access rules for free, paid and enrolled-only content.",
        "Instructor analytics for enrolments and completion by module.",
      ],
    },
    features: [
      { title: "Course discovery", text: "Browse by topic and level, with clear outcomes for each course." },
      { title: "Student dashboard", text: "Enrolled courses, progress bars and a one-click resume." },
      { title: "Lesson player", text: "Video, text and resources with mark-as-complete and notes." },
      { title: "Progress tracking", text: "Completion tracked per lesson, module and course." },
      { title: "Instructor tools", text: "Create courses, reorder modules and publish lessons." },
      { title: "Payments", text: "Optional paid enrolment through Stripe." },
    ],
    technologies: ["Next.js", "React", "Node.js", "MongoDB", "Mongoose", "Stripe", "Tailwind CSS"],
    heroImage: "studentsLaptops",
    gallery: ["onlineLesson", "studyDesk", "writingNotes"],
    services: ["web-application-development"],
    mockup: { variant: "learning", brand: "LearnSpace", accent: "#6b46c1", tint: "#f2eefb" },
  },
  {
    slug: "eventora",
    name: "Eventora",
    status: "Concept Project",
    category: "Booking",
    industry: "Events",
    type: "Event Management Platform",
    tagline: "From announcement to check-in, in one place.",
    shortDescription:
      "An event platform with event discovery, registration and ticket booking, attendee management and organiser administration.",
    overview: [
      "Eventora is a concept platform for organisers who run conferences, workshops and meetups. Attendees discover events, register or buy tickets and receive confirmation instantly.",
      "Organisers manage events, ticket types, capacity and attendee lists from an admin area, and can export attendees or check them in on the day.",
    ],
    challenges: [
      "Ticket types have different prices and capacity limits that must never be oversold.",
      "Registration forms vary by event (dietary needs, company, session choices).",
      "Organisers need attendee data in a usable format before and during the event.",
      "Event pages need to share well on social media to drive registrations.",
    ],
    solution: {
      summary:
        "A Next.js platform with capacity-aware ticketing, configurable registration fields, Stripe payments and an organiser dashboard.",
      points: [
        "Ticket inventory checked and reserved server-side at checkout.",
        "Custom registration questions per event.",
        "Attendee list with search, CSV export and QR-code check-in.",
        "Rich Open Graph metadata for every event page.",
      ],
    },
    features: [
      { title: "Event discovery", text: "Upcoming events by date, category and location or online." },
      { title: "Registration & tickets", text: "Free registration or paid tickets with capacity limits." },
      { title: "Custom forms", text: "Organisers choose the questions each event needs." },
      { title: "Confirmations", text: "Email confirmations with calendar invites and ticket QR codes." },
      { title: "Organiser dashboard", text: "Sales, registrations and capacity at a glance." },
      { title: "Check-in", text: "Scan or search attendees at the door." },
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Stripe", "Tailwind CSS"],
    heroImage: "conferenceAudience",
    gallery: ["concertCrowd", "conferenceStage", "eventHall"],
    services: ["booking-systems", "web-application-development"],
    mockup: { variant: "events", brand: "Eventora", accent: "#d43f5e", tint: "#fbeff1" },
  },
];

/** Projects featured on the homepage, in display order. */
export const featuredSlugs = ["estateflow", "medbook", "shopora", "taskpilot", "stayvista", "buildsphere"];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects() {
  return featuredSlugs.map(getProject).filter(Boolean);
}

export function getAdjacentProjects(slug) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
