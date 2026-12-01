import RouteTransition from "@/components/motion/RouteTransition";

/** Re-mounts on every navigation; see RouteTransition for behaviour. */
export default function Template({ children }) {
  return <RouteTransition>{children}</RouteTransition>;
}
