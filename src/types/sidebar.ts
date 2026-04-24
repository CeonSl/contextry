export interface SidebarItemData {
    label: string;
    href: string;
    iconName?: string;
    active?: boolean;
}

export interface SidebarProps {
    items?: SidebarItemData[];
    userName?: string;
    userEmail?: string;
    version?: string;
}
