import { SecurityPage } from "@/components/subpages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("en", "security");

export default function Page() {
  return <SecurityPage locale="en" />;
}
