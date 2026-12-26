import { MONTH_LABELS } from '../api/mockData';

const STATUS_STYLES = {
  b: { bg: 'bg-[#1F5A52]', text: 'text-white', label: 'Best' },
  o: { bg: 'bg-[#E8D5A8]', text: 'text-[#5A4212]', label: 'Fair' },
  x: { bg: 'bg-[#EAE4D9]', text: 'text-[#8C8A82]', label: 'Avoid' },
};

// Renders PDF 2's 12-character best_months contract (January -> December: b/o/x)
export default function BestMonthsStrip({ value = 'bbooxxxooobb', compact = false }) {
  const normalized = String(value || 'bbooxxxooobb')
    .padEnd(12, 'o')
    .slice(0, 12)
    .toLowerCase();

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
          Best months
        </span>
        {!compact && (
          <div className="flex items-center gap-2.5 text-[10px] text-[#52615B]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#1F5A52]" /> Best
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#E8D5A8]" /> Fair
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-[#EAE4D9]" /> Avoid
            </span>
          </div>
        )}
      </div>
      <div className="grid grid-cols-12 gap-1">
        {normalized.split('').map((ch, idx) => {
          const style = STATUS_STYLES[ch] || STATUS_STYLES.o;
          return (
            <div
              key={idx}
              title={`${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][idx]}: ${style.label}`}
              className={`flex flex-col items-center justify-center rounded-md ${compact ? 'py-1' : 'py-1.5'} ${style.bg} ${style.text} text-[10px] font-semibold leading-none transition`}
            >
              {MONTH_LABELS[idx]}
            </div>
          );
        })}
      </div>
    </div>
  );
}
