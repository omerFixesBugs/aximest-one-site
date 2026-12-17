import RootShell, { rootMetadata } from "@/components/RootShell";
import { hind, outfit } from "@/lib/fonts";

export const metadata = rootMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en" fonts={`${outfit.variable} ${hind.variable}`}>{children}</RootShell>;
}
