import { AlertTriangle, RotateCcw, WifiOff, ShieldAlert, SearchX } from 'lucide-react';

const ICON_MAP = {
  network_error: WifiOff,
  http_401: ShieldAlert,
  http_403: ShieldAlert,
  not_found: SearchX,
  http_404: SearchX,
};

export default function ErrorState({
  title = 'Something went wrong',
  message = 'We could not load this content right now.',
  code,
  onRetry,
  actionLabel = 'Try again',
  className = '',
}) {
  const Icon = ICON_MAP[code] || AlertTriangle;
  return (
    <div
      role="alert"
      className={`rounded-2xl border border-[#C25E2E]/20 bg-[#C25E2E]/5 p-5 flex flex-col sm:flex-row sm:items-center gap-4 ${className}`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C25E2E]/12 text-[#C25E2E]">
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-sans text-sm font-semibold text-[#17211E]">{title}</h3>
        <p className="text-sm text-[#52615B] mt-0.5 leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#17211E]/15 bg-white px-4 py-2 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] transition shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {actionLabel}
        </button>
      )}
    </div>
  );
}
