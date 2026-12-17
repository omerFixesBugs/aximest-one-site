import { DepartmentPage, deptMeta } from "@/components/subpages";
import { groups } from "@/components/Header";
import type { Group } from "@/site.config";

export const dynamicParams = false;
export const generateStaticParams = () => groups.map((dept) => ({ dept }));

type Props = { params: Promise<{ dept: Group }> };

export async function generateMetadata({ params }: Props) {
  return deptMeta("en", (await params).dept);
}

export default async function Page({ params }: Props) {
  return <DepartmentPage locale="en" g={(await params).dept} />;
}
