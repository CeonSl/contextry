import { useEffect, useState } from "preact/hooks";
import { api } from "@lib/api";

interface Props {
    redirectPath?: string;
    t?: {
        auth: {
            processingLogin: string;
            loginSuccessful: string;
            loginFailed: string;
        };
    };
}

export default function AuthCallback({ redirectPath = "/", t }: Props) {
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                // Google returns the id_token in the URL fragment: #id_token=...&state=...
                const hash = window.location.hash.replace(/^#/, "");
                const params = new URLSearchParams(hash);
                const id_token = params.get("id_token") || new URLSearchParams(window.location.search).get("id_token");

                if (!id_token) {
                    // No id_token -> user opened the callback URL directly. Redirect quietly.
                    window.location.replace(redirectPath);
                    return;
                }

                // Send id_token to backend; backend sets cookies (auth_token, refresh_token)
                await api.fetchJson("/auth/google", { method: "POST", json: { id_token } });

                setStatus("success");
                // Replace the URL and redirect to app entry (avoids exposing token in history)
                window.location.replace(redirectPath);
            } catch (err: any) {
                setStatus("error");
                setMessage(err?.message ? String(err.message) : String(err));
            }
        })();
    }, [redirectPath]);

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="rounded-xl border border-white/8 bg-sx-surface/40 p-8 text-center">
                {status === "loading" && <p className="text-sx-muted">{t?.auth.processingLogin}</p>}
                {status === "success" && <p className="text-sx-success">{t?.auth.loginSuccessful}</p>}
                {status === "error" && (
                    <div>
                        <p className="text-sx-error mb-2">{t?.auth.loginFailed}</p>
                        <p className="text-sx-muted text-sm">{message}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
