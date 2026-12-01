import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";

const SLUG = "website-development";

export const metadata = serviceMetadata(SLUG);

export default function Page() {
  return <ServicePage slug={SLUG} />;
}
