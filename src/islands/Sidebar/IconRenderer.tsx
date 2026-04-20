import { DashboardIcon } from "@components/icons/DashboardIcon";
import { BrainIcon } from "@components/icons/BrainIcon";
import { ChatIcon } from "@components/icons/ChatIcon";

interface IconRendererProps {
    name: string;
    active: boolean;
    className?: string;
}

export const IconRenderer = ({ name, active, className }: IconRendererProps) => {
    const defaultClassName = "w-full h-full";
    const combinedClassName = className ? `${defaultClassName} ${className}` : defaultClassName;

    switch (name) {
        case "projects":
            return <BrainIcon className={combinedClassName} />;
        case "dashboard":
            return <DashboardIcon className={combinedClassName} />;
        case "chat":
            return <ChatIcon className={combinedClassName} />;
        default:
            return <span className="text-[10px]">⚡</span>;
    }
};
