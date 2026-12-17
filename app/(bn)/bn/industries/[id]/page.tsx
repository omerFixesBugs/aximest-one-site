import { IndustryPage, industryMeta } from "@/components/subpages";
import { site } from "@/site.config";

export const dynamicParams = false;
export const generateStaticParams = () => site.industries.map((x) => ({ id: x.id }));

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return industryMeta("bn", (await params).id);
}

export default async function Page({ params }: Props) {
  return <IndustryPage locale="bn" id={(await params).id} />;
}
