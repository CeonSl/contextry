import type { SidebarItemData } from "../islands/Sidebar/types";

export const getSidebarItems = (currentPath: string): SidebarItemData[] => [
  {
    label: "Dashboard",
    href: "/es",
    iconName: "dashboard",
    active: currentPath === "/es" || currentPath === "/es/",
  },
  {
    label: "Proyectos",
    href: "/es/projects",
    iconName: "projects",
    active: currentPath.includes("/projects"),
  },
  {
    label: "Chat",
    href: "/es/chat",
    iconName: "chat",
    active: currentPath.includes("/chat"),
  },
];
