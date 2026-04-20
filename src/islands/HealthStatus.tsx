import { useEffect, useState } from "preact/hooks";
import { api, apiCall } from "../lib/api";
import type { HealthResponse, Props } from "../types/health";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@components/ui/card";
import { Badge } from "@components/ui/badge";
import { Button } from "@components/ui/Button";
import { en } from "../i18n/en";

type ServiceStatus = "ok" | "degraded" | "error" | string;

const SERVICE_ICONS: Record<string, string> = {
    database: "📊",
    storage: "💾",
    ai_model: "🤖",
};

function serviceVariant(status: ServiceStatus): "success" | "warning" | "error" {
    if (status === "ok") return "success";
    if (status === "degraded") return "warning";
    return "error";
}

function parseTimestamp(ts: string | number | undefined): string {
    if (!ts) return "—";
    try {
        const d =
            typeof ts === "number"
                ? new Date(ts)
                : isNaN(Number(ts))
                    ? new Date(String(ts))
                    : new Date(Number(ts));
        return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch {
        return "N/A";
    }
}


export default function HealthStatus({ initialData, t = en.health }: Props) {
    const [data, setData] = useState(initialData);
    const [formattedTimestamp, setFormattedTimestamp] = useState<string>(t.evaluating);
    const [refreshing, setRefreshing] = useState(false);

    const checkHealth = async () => {
        setRefreshing(true);
        try {
            const res: HealthResponse = await apiCall(api.health.$get());
            setData(res);
        } catch (error) {
            console.error("Error en re-chequeo:", error);
        } finally {
            setRefreshing(false);
        }
    };

    useEffect(() => {
        setFormattedTimestamp(parseTimestamp(data?.timestamp));
    }, [data?.timestamp]);

    useEffect(() => {
        const interval = setInterval(checkHealth, 30000);
        return () => clearInterval(interval);
    }, []);

    const isHealthy = data?.status === "healthy";
    const services = data?.services ? Object.entries(data.services) : [];

    return (
        <Card className="bg-sx-surface w-full max-w-sm">
            {/* Header */}
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-sx-accent text-lg">⬡</span>
                        <CardTitle className="text-sx-text">{t.engineName}</CardTitle>
                    </div>
                    <Badge variant={isHealthy ? "success" : "error"}>
                        <span
                            className={`h-1.5 w-1.5 rounded-full ${isHealthy ? "bg-sx-success" : "bg-sx-error"} animate-pulse`}
                        />
                        {isHealthy ? t.statusOperational : t.statusDegraded}
                    </Badge>
                </div>
                <CardDescription className="text-sx-muted/70 text-xs">
                    {t.cardDescription}
                </CardDescription>
            </CardHeader>

            {/* Services */}
            <CardContent className="pt-0">
                <p className="text-[10px] uppercase tracking-widest text-sx-accent/70 font-semibold mb-3">
                    {t.servicesLabel}
                </p>
                <div className="flex flex-col gap-2">
                    {services.map(([name, status]) => (
                        <div
                            key={name}
                            className="flex items-center justify-between rounded-lg bg-sx-bg/60 px-3 py-2.5"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-base">{SERVICE_ICONS[name] ?? "⚙"}</span>
                                <span className="text-sm capitalize text-sx-muted">
                                    {t.serviceNames[name as keyof typeof t.serviceNames] ?? name.replace("_", " ")}
                                </span>
                            </div>
                            <Badge variant={serviceVariant(status as ServiceStatus)}>
                                {(status as string).toUpperCase()}
                            </Badge>
                        </div>
                    ))}
                </div>
            </CardContent>

            {/* Footer */}
            <CardFooter className="justify-between border-t border-white/5 pt-3">
                <span className="text-[10px] font-mono text-sx-muted/50">
                    {t.lastSync}:{" "}
                    <span className="text-sx-muted/80">
                        {formattedTimestamp}
                    </span>
                </span>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={checkHealth}
                    disabled={refreshing}
                    className="text-[10px] uppercase tracking-widest text-sx-accent/60 hover:text-sx-accent h-auto px-2 py-1 cursor-pointer"
                >
                    {refreshing ? t.syncing : t.refresh}
                </Button>
            </CardFooter>
        </Card>
    );
}