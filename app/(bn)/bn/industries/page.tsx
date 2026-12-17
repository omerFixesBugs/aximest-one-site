import { IndustriesPage } from "@/components/subpages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "industries");

export default function Page() {
  return <IndustriesPage locale="bn" />;
}
