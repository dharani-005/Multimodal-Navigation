import { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

// Renders Google Identity Services button when VITE_GOOGLE_CLIENT_ID is set.
// When no client ID is configured yet, provides a clear preview-mode Google button
// that exercises the same /auth/google/ account-linking handler safely.
export default function GoogleSignInButton({ onCredential, disabled = false, label = 'Continue with Google' }) {
  const containerRef = useRef(null);
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const [gsiReady, setGsiReady] = useState(false);

  useEffect(() => {
    if (!clientId) return;

    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (window.google?.accounts?.id && containerRef.current) {
        clearInterval(timer);
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: (response) => {
              if (response?.credential) {
                onCredential(response.credential, null);
              }
            },
          });
          containerRef.current.innerHTML = '';
          window.google.accounts.id.renderButton(containerRef.current, {
            theme: 'outline',
            size: 'large',
            width: Math.min(360, containerRef.current.offsetWidth || 320),
            text: 'continue_with',
            shape: 'pill',
          });
          setGsiReady(true);
        } catch {
          setGsiReady(false);
        }
      } else if (attempts > 25) {
        clearInterval(timer);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [clientId, onCredential]);

  if (clientId && gsiReady) {
    return (
      <div className="flex justify-center">
        <div ref={containerRef} className={disabled ? 'opacity-60 pointer-events-none' : ''} />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {clientId ? <div ref={containerRef} className="hidden" /> : null}
      <button
        type="button"
        disabled={disabled}
        onClick={() =>
          onCredential('preview-google-id-token', {
            email: 'explorer@wayfarer.app',
            first_name: 'Ananya',
            last_name: 'Rao',
          })
        }
        className="w-full flex items-center justify-center gap-3 rounded-full border border-[#17211E]/18 bg-white hover:bg-[#F3EFE6] px-4 py-2.5 text-sm font-medium text-[#17211E] transition cursor-pointer disabled:opacity-60"
      >
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
          />
        </svg>
        <span>{label}</span>
        {!clientId && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1F5A52]/10 px-2 py-0.5 text-[11px] font-medium text-[#1F5A52]">
            <ShieldCheck className="h-3 w-3" /> Demo GIS
          </span>
        )}
      </button>
    </div>
  );
}
