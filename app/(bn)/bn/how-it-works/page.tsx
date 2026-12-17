import { HowItWorksPage } from "@/components/subpages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "how");

export default function Page() {
  return <HowItWorksPage locale="bn" />;
}
