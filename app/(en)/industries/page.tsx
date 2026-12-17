import { IndustriesPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "industries");

export default function Page() {
  return <IndustriesPage locale="en" />;
}
