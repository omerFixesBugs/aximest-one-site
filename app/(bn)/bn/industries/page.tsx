import { IndustriesPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "industries");

export default function Page() {
  return <IndustriesPage locale="bn" />;
}
