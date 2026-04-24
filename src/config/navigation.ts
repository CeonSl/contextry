import type { SidebarItemData } from "@islands/Sidebar";

export const getSidebarItems = (currentPath: string): SidebarItemData[] => [
  {
    label: "Dashboard",
    href: "/es/admin",
    iconName: "dashboard",
    active: currentPath === "/es/admin",
  },
  {
    label: "Proyectos",
    href: "/es/admin/projects",
    iconName: "projects",
    active: currentPath.includes("/projects"),
  },
  {
    label: "Chat",
    href: "/es/admin/chat",
    iconName: "chat",
    active: currentPath.includes("/chat"),
  },
];
