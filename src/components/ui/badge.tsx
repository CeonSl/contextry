import type { ComponentChildren } from "preact";
import { cn } from "@lib/utils";

type BadgeVariant = "success" | "warning" | "error" | "default";

type BadgeProps = {
    variant?: BadgeVariant;
    className?: string;
    children?: ComponentChildren;
};

const variantClasses: Record<BadgeVariant, string> = {
    success:
        "bg-sx-success/15 text-sx-success border border-sx-success/30",
    warning:
        "bg-sx-warning/15 text-sx-warning border border-sx-warning/30",
    error:
        "bg-sx-error/15 text-sx-error border border-sx-error/30",
    default:
        "bg-white/10 text-sx-muted border border-white/10",
};

export function Badge({ variant = "default", className, children }: BadgeProps) {
    return (
        <span
            data-slot="badge"
            className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase",
                variantClasses[variant],
                className,
            )}
        >
            {children}
        </span>
    );
}
