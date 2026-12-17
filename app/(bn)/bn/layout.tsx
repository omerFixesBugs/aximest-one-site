import { hindBn } from "@/lib/fonts-bn";

// Nested (not root) layout, so the preloaded Bangla font is preloaded on /bn routes only.
export default function BnLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${hindBn.variable} font-sans`}>{children}</div>;
}
