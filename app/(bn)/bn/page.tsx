import { Landing } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "home");

export default function Page() {
  return <Landing locale="bn" />;
}
