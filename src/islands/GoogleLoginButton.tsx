import { GoogleIcon } from "@components/icons/GoogleIcon";
import { useState } from "preact/hooks";
import {
    DEFAULT_BACKEND_URL,
    GOOGLE_OAUTH_URL,
    GOOGLE_OAUTH_SCOPE,
    AUTH_CALLBACK_PATH,
} from "../config/constants";

interface Props {
    label?: string;
    clientId?: string;
    backendUrl?: string;
    redirectPath?: string;
}

export function GoogleLoginButton({
    label = "Continue with Google",
    clientId,
    backendUrl = DEFAULT_BACKEND_URL,
    redirectPath = "/app",
}: Props) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = () => {
        if (!clientId) {
            setError("Google Client ID not configured.");
            return;
        }
        setLoading(true);
        setError(null);

        // Build Google OAuth URL
        const params = new URLSearchParams({
            client_id: clientId,
            redirect_uri: `${window.location.origin}${AUTH_CALLBACK_PATH}`,
            response_type: "id_token",
            scope: GOOGLE_OAUTH_SCOPE,
            nonce: Math.random().toString(36).slice(2),
            prompt: "select_account",
        });

        window.location.href = `${GOOGLE_OAUTH_URL}?${params}`;
    };

    return (
        <div className="flex flex-col items-center gap-2">
            <button
                type="button"
                onClick={handleLogin}
                disabled={loading}
                className="flex items-center gap-3 px-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-200 text-sx-text font-medium text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-w-55 justify-center backdrop-blur-sm"
            >
                {/* Google icon */}
                <GoogleIcon />
                {loading ? "Redirecting…" : label}
            </button>
            {error && <p className="text-sx-error text-xs">{error}</p>}
        </div>
    );
}
