import {
  BadgePercent, Barcode, Bot, Boxes, ChartLine, Globe, IdCard, Megaphone, MessageSquareText, ScanBarcode,
  ShoppingBag, Smartphone, Store, Truck, Users, Wallet, WandSparkles, WifiOff, type LucideIcon,
} from "lucide-react";

// Module icons named in site.config.ts. Add the import here when a config icon changes.
const icons: Record<string, LucideIcon> = {
  BadgePercent, Barcode, Bot, Boxes, ChartLine, Globe, IdCard, Megaphone, MessageSquareText, ScanBarcode,
  ShoppingBag, Smartphone, Store, Truck, Users, Wallet, WandSparkles, WifiOff,
};

export function ModuleIcon({ name, size = 26 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Boxes;
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
