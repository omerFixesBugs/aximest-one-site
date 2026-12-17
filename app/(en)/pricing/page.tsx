import { PricingPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "pricing");

export default function Page() {
  return <PricingPage locale="en" />;
}
