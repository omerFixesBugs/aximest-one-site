import { RedirectPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

// Moved to /industries#fashion; kept as a static redirect for old links.
export const metadata = { ...pageMeta("en", "clothing"), robots: { index: false, follow: true } };

export default function Page() {
  return <RedirectPage locale="en" />;
}
