export default function Loading({ label = 'Loading...', className = 'py-12' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 text-[#52615B] ${className}`}>
      <div className="relative h-8 w-8">
        <div className="absolute inset-0 rounded-full border-2 border-[#E6DFD1]" />
        <div className="absolute inset-0 rounded-full border-2 border-t-[#C25E2E] animate-spin" />
      </div>
      {label && <p className="text-sm font-medium tracking-tight">{label}</p>}
    </div>
  );
}
