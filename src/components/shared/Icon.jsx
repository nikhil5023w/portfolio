import {
  Globe,
  ShoppingBag,
  LayoutDashboard,
  CalendarCheck,
  RefreshCw,
  Wrench,
  Layers,
} from "lucide-react";

// Explicit map keeps the bundle small (no wildcard import of every icon).
const ICONS = { Globe, ShoppingBag, LayoutDashboard, CalendarCheck, RefreshCw, Wrench, Layers };

export default function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || Globe;
  return <Cmp aria-hidden="true" {...props} />;
}
