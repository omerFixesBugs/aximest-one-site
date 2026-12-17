import { DemoPage } from "@/components/subpages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "demo");

export default function Page() {
  return <DemoPage locale="en" />;
}
