import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";

const SLUG = "maintenance-support";

export const metadata = serviceMetadata(SLUG);

export default function Page() {
  return <ServicePage slug={SLUG} />;
}
