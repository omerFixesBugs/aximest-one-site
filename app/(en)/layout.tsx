import RootShell, { rootMetadata } from "@/components/RootShell";
import { hind, mono, outfit } from "@/lib/fonts";

export const metadata = rootMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en" fonts={`${outfit.variable} ${mono.variable} ${hind.variable}`}>{children}</RootShell>;
}
