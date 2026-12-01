/**
 * Navigation data. Kept intentionally light (no long copy) because the header
 * is a client component and everything imported here ships to the browser.
 */

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const serviceNav = [
  { label: "Website Development", href: "/services/website-development", note: "Business, corporate & portfolio sites", icon: "Globe" },
  { label: "E-commerce", href: "/services/ecommerce-development", note: "Catalogues, carts, checkout & orders", icon: "ShoppingBag" },
  { label: "Web Applications", href: "/services/web-application-development", note: "Dashboards, CRMs & custom tools", icon: "LayoutDashboard" },
  { label: "Booking Systems", href: "/services/booking-systems", note: "Appointments, rooms & events", icon: "CalendarCheck" },
  { label: "Website Redesign", href: "/services/website-redesign", note: "Modernise, migrate & speed up", icon: "RefreshCw" },
  { label: "Maintenance & Support", href: "/services/maintenance-support", note: "Fixes, updates & deployments", icon: "Wrench" },
];

export const footerNav = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Process", href: "/process" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
