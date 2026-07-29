import {
  LayoutDashboard,
  ClipboardCheck,
  Boxes,
  FolderOpen,
  TriangleAlert,
  FileText,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const navigation: NavigationItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Assessments",
    href: "/assessments",
    icon: ClipboardCheck,
  },
  {
    label: "AI Inventory",
    href: "/inventory",
    icon: Boxes,
  },
  {
    label: "Evidence",
    href: "/evidence",
    icon: FolderOpen,
  },
  {
    label: "Findings",
    href: "/findings",
    icon: TriangleAlert,
    badge: "4",
  },
  {
    label: "Reports",
    href: "/reports",
    icon: FileText,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];