import { PlatformPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "platform");

export default function Page() {
  return <PlatformPage locale="en" />;
}
