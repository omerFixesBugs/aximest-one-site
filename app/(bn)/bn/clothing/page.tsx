import { ClothingPage } from "@/components/pages";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("bn", "clothing");

export default function Page() {
  return <ClothingPage locale="bn" />;
}
