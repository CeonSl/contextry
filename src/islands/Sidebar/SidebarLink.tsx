import { useEffect, useState } from "preact/hooks";
import { cn } from "@lib/utils";
import type { SidebarItemData } from "./types";
import { IconRenderer } from "./IconRenderer";

export const SidebarLink = ({
    href,
    iconName,
    label,
    active
}: SidebarItemData) => {
    return (
        <a
            href={href}
            className={cn(
                "flex items-center gap-3 border-l-4 border-transparent rounded-r-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 group relative",
                active
                    ? "border-sx-accent/85 text-gray-200 shadow-lg shadow-sx-accent/10 bg-sx-accent/10 ml-0.5"
                    : "text-sx-muted hover:bg-white/5 hover:text-sx-text border border-transparent"
            )}
        >
            <span className={cn(
                "w-5 h-5 flex-shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-110",
                active ? "text-white" : "text-sx-accent/80 group-hover:text-sx-accent"
            )}>
                {iconName ? (
                    <IconRenderer
                        name={iconName}
                        active={active!}
                        className={cn(active ? "text-gray-200" : "text-sx-accent/80 group-hover:text-sx-accent")}
                    />
                ) : (
                    "⚡"
                )}
            </span>
            <span className="truncate">{label}</span>
        </a>
    );
};
