import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";

const SLUG = "website-redesign";

export const metadata = serviceMetadata(SLUG);

export default function Page() {
  return <ServicePage slug={SLUG} />;
}
