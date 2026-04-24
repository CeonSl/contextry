import { DashboardIcon } from "@components/icons/DashboardIcon";
import { ChatIcon } from "@components/icons/ChatIcon";
import { ProjectsIcon } from "@components/icons/ProjectIcon";

interface IconRendererProps {
    name: string;
    className?: string;
}

export const IconRenderer = ({ name, className }: IconRendererProps) => {
    const defaultClassName = "w-full h-full";
    const combinedClassName = className ? `${defaultClassName} ${className}` : defaultClassName;

    switch (name) {
        case "projects":
            return <ProjectsIcon className={combinedClassName} />;
        case "dashboard":
            return <DashboardIcon className={combinedClassName} />;
        case "chat":
            return <ChatIcon className={combinedClassName} />;
        default:
            return <span className="text-[10px]">⚡</span>;
    }
};
