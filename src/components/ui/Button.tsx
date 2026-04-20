import type { ComponentChildren } from "preact";
import { cn } from "@lib/utils";

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

type ButtonProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
    children?: ComponentChildren;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
    onClick?: (e: MouseEvent) => void;
    asChild?: boolean;
    href?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
    default:
        "btn-sx-gradient shadow-sm font-bold text-sx-accent-dark! hover:shadow-[0_0_16px_oklch(0.45_0.15_264/0.45)]",
    destructive:
        "bg-sx-error text-white shadow-xs hover:bg-sx-error/85 hover:shadow-[0_0_12px_oklch(0.63_0.24_27/0.4)] focus-visible:ring-sx-error/30",
    outline:
        "border border-sx-accent/30 bg-transparent text-sx-text shadow-xs hover:bg-sx-accent/10 hover:border-sx-accent/60 hover:shadow-[0_0_10px_oklch(0.45_0.15_264/0.2)]",
    secondary:
        "bg-sx-surface text-sx-text shadow-xs hover:bg-sx-surface/70 border border-white/10 hover:border-white/20 hover:shadow-md",
    ghost:
        "text-sx-text hover:bg-sx-accent/10 hover:text-sx-text",
    link:
        "text-sx-accent underline-offset-4 hover:underline hover:text-sx-text",
};

const sizeClasses: Record<ButtonSize, string> = {
    default: "h-9 px-4 py-2 has-[>svg]:px-3",
    sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 text-xs",
    lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
    icon: "size-9",
};

export function Button({
    variant = "default",
    size = "default",
    className,
    children,
    disabled,
    type = "button",
    onClick,
    href,
}: ButtonProps) {
    const classes = cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium",
        "transition-all duration-200 ease-out",
        "hover:-translate-y-px active:translate-y-0 active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        variantClasses[variant],
        sizeClasses[size],
        className,
    );

    if (href) {
        return (
            <a href={href} className={classes}>
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={classes}
        >
            {children}
        </button>
    );
}
