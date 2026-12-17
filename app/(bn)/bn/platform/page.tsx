import { PlatformPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "platform");

export default function Page() {
  return <PlatformPage locale="bn" />;
}
