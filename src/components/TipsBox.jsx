import { Lightbulb } from 'lucide-react';

// Tips box refreshed whenever place, start, or route option changes (from PDF 2 brief)
export default function TipsBox({ tips = [], loading = false }) {
  if (loading) {
    return (
      <div className="rounded-xl border border-[#C88A2E]/25 bg-[#C88A2E]/8 p-3.5 animate-pulse space-y-2">
        <div className="h-3 w-24 rounded bg-[#C88A2E]/25" />
        <div className="h-3 w-full rounded bg-[#C88A2E]/15" />
        <div className="h-3 w-4/5 rounded bg-[#C88A2E]/15" />
      </div>
    );
  }

  if (!tips || tips.length === 0) return null;

  return (
    <div className="rounded-xl border border-[#C88A2E]/28 bg-[#F8F1E1] p-3.5">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A5A12] mb-2">
        <Lightbulb className="h-3.5 w-3.5 text-[#C88A2E]" />
        Route & visitor tips
      </div>
      <ul className="space-y-1.5">
        {tips.slice(0, 4).map((tip, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#3D311E]">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C88A2E]" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
