import { DemoPage } from "@/components/subpages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "demo");

export default function Page() {
  return <DemoPage locale="bn" />;
}
