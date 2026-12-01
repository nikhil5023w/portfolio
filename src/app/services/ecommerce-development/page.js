import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";

const SLUG = "ecommerce-development";

export const metadata = serviceMetadata(SLUG);

export default function Page() {
  return <ServicePage slug={SLUG} />;
}
