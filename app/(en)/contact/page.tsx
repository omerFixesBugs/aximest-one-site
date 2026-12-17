import { ContactPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "contact");

export default function Page() {
  return <ContactPage locale="en" />;
}
