import { useEffect, useState } from "preact/hooks";
import { api, apiCall } from "../lib/api";
import type { Props } from "../types/health";

// El RPC deduce los tipos automáticamente, pero podemos extraer el tipo de la respuesta

export default function HealthStatus({ initialData }: Props) {
    const [data, setData] = useState(initialData);
    const [formattedTimestamp, setFormattedTimestamp] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const checkHealth = async () => {
        try {
            // Este log saldrá en el NAVEGADOR cuando se ejecute el intervalo
            console.log("🔄 Re-chequeando salud desde el cliente...");
            const res = await apiCall(api.health.$get());
            setData(res);
        } catch (error) {
            console.error("Error en re-chequeo:", error);
        }
    };

    // Formatea el timestamp cuando cambie y muestra un placeholder hasta que esté listo
    useEffect(() => {
        if (!data?.timestamp) {
            setFormattedTimestamp(null);
            return;
        }

        let parsed: Date;
        try {
            if (typeof data.timestamp === "number") parsed = new Date(data.timestamp);
            else if (!isNaN(Number(data.timestamp))) parsed = new Date(Number(data.timestamp));
            else parsed = new Date(String(data.timestamp));
        } catch (e) {
            setFormattedTimestamp("N/A");
            return;
        }

        const formatted = parsed.toLocaleTimeString();
        setFormattedTimestamp(formatted);
    }, [data?.timestamp]);

    useEffect(() => {
        // No llamamos a checkHealth inmediatamente porque ya tenemos initialData
        const interval = setInterval(checkHealth, 30000);
        return () => clearInterval(interval);
    }, []);

    if (loading && !data) return <div className="animate-pulse text-zinc-500">Verificando sistemas...</div>;

    return (
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl max-w-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-white">Estado del Engine</h3>
                <span className={`h-3 w-3 rounded-full ${data?.status === 'healthy' ? 'bg-emerald-500' : 'bg-red-500'}`} />
            </div>

            <div className="space-y-2">
                {data && Object.entries(data.services).map(([service, status]) => (
                    <div key={service} className="flex justify-between text-sm border-b border-zinc-800 pb-1">
                        <span className="capitalize text-zinc-400">{service}</span>
                        <span className={status === 'ok' ? 'text-emerald-400' : 'text-red-400 font-bold'}>
                            {(status as any).toUpperCase()}
                        </span>
                    </div>
                ))}
            </div>

                <p className="mt-4 text-[10px] text-zinc-600 text-right font-mono">
                Last Sync: {formattedTimestamp ?? "Evaluando..."}
            </p>
        </div>
    );
}