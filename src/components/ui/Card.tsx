import type { ComponentChildren } from "preact";
import { cn } from "@lib/utils";

type DivProps = {
    className?: string;
    children?: ComponentChildren;
    [key: string]: any;
};

export function Card({ className, children, ...props }: DivProps) {
    return (
        <div
            data-slot="card"
            className={cn(
                "rounded-2xl border border-white/10 shadow-lg flex flex-col",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ className, children, ...props }: DivProps) {
    return (
        <div
            data-slot="card-header"
            className={cn("flex flex-col gap-1 px-6 pt-6 pb-4", className)}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardTitle({ className, children, ...props }: DivProps) {
    return (
        <h3
            data-slot="card-title"
            className={cn("text-lg font-semibold leading-none tracking-tight", className)}
            {...props}
        >
            {children}
        </h3>
    );
}

export function CardDescription({ className, children, ...props }: DivProps) {
    return (
        <p
            data-slot="card-description"
            className={cn("text-sm", className)}
            {...props}
        >
            {children}
        </p>
    );
}

export function CardContent({ className, children, ...props }: DivProps) {
    return (
        <div
            data-slot="card-content"
            className={cn("px-6 pb-4", className)}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardFooter({ className, children, ...props }: DivProps) {
    return (
        <div
            data-slot="card-footer"
            className={cn("flex items-center px-6 pb-6 pt-2", className)}
            {...props}
        >
            {children}
        </div>
    );
}
