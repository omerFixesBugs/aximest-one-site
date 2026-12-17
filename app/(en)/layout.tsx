import RootShell, { rootMetadata } from "@/components/RootShell";

export const metadata = rootMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
