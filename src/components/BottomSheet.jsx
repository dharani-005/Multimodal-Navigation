import { useEffect, useRef, useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

// Pointer-draggable bottom sheet matching PDF 2's Heritage Route Planner layout.
// Three snap heights: 'peek' | 'half' | 'expanded'.
const SNAP_HEIGHTS = {
  peek: 104,
  half: 340,
  expanded: 560,
};

const TOP_CLEARANCE = 76; // Leaves the floating ticker cleanly visible

export default function BottomSheet({
  snap = 'half',
  onSnapChange,
  header,
  children,
  className = '',
}) {
  const sheetRef = useRef(null);
  const [dragHeight, setDragHeight] = useState(null);
  const [maxAllowed, setMaxAllowed] = useState(() =>
    typeof window !== 'undefined' ? Math.max(320, window.innerHeight - 160) : 580
  );
  const startRef = useRef({ y: 0, height: SNAP_HEIGHTS.half, active: false });

  useEffect(() => {
    const host = sheetRef.current?.closest('main') || sheetRef.current?.offsetParent;
    const measure = () => {
      const hostH = host?.clientHeight || window.innerHeight - 56;
      setMaxAllowed(Math.max(260, hostH - TOP_CLEARANCE));
    };
    measure();
    window.addEventListener('resize', measure);
    const observer = typeof ResizeObserver !== 'undefined' && host ? new ResizeObserver(measure) : null;
    if (observer && host) observer.observe(host);
    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, []);

  const baseHeight = SNAP_HEIGHTS[snap] || SNAP_HEIGHTS.half;
  const currentHeight = Math.min(maxAllowed, Math.max(96, dragHeight ?? baseHeight));

  const onPointerDown = (e) => {
    // Do not hijack clicks on interactive controls inside the sheet header
    if (e.target.closest('button, a, input, select, textarea')) return;
    startRef.current = {
      y: e.clientY,
      height: currentHeight,
      active: true,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!startRef.current.active) return;
    const dy = startRef.current.y - e.clientY;
    setDragHeight(Math.min(maxAllowed, Math.max(96, startRef.current.height + dy)));
  };

  const onPointerUp = (e) => {
    if (!startRef.current.active) return;
    startRef.current.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    if (dragHeight === null) return;
    const target = dragHeight;
    setDragHeight(null);

    if (target < 195) onSnapChange?.('peek');
    else if (target < Math.min(440, maxAllowed * 0.72)) onSnapChange?.('half');
    else onSnapChange?.('expanded');
  };

  const cycleSnap = () => {
    if (snap === 'peek') onSnapChange?.('half');
    else if (snap === 'half') onSnapChange?.('expanded');
    else onSnapChange?.('peek');
  };

  return (
    <section
      ref={sheetRef}
      aria-label="Place details and route planner sheet"
      style={{ height: `${currentHeight}px` }}
      className={`relative z-20 flex flex-col overflow-hidden rounded-t-[26px] border border-[#17211E]/12 bg-[#FBF9F4] shadow-[0_-14px_40px_-16px_rgba(23,33,30,0.28)] ${
        dragHeight === null ? 'transition-[height] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
      } ${className}`}
    >
      {/* Drag handle & header */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="shrink-0 touch-none cursor-grab active:cursor-grabbing px-4 sm:px-6 pt-2.5 pb-3 border-b border-[#17211E]/8"
      >
        <div className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-[#17211E]/18" />
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">{header}</div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSnapChange?.(snap === 'peek' ? 'half' : snap === 'half' ? 'expanded' : 'half');
              }}
              aria-label={snap === 'expanded' ? 'Collapse sheet' : 'Expand sheet'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#17211E]/12 bg-white text-[#17211E] hover:bg-[#F3EFE6] cursor-pointer"
            >
              {snap === 'expanded' ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronUp className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                cycleSnap();
              }}
              className="hidden sm:inline-flex rounded-full border border-[#17211E]/12 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#52615B] hover:text-[#17211E] hover:bg-[#F3EFE6] cursor-pointer capitalize"
            >
              {snap}
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Sheet Body */}
      <div className="flex-1 overflow-y-auto soft-scroll px-4 sm:px-6 py-4">
        {children}
      </div>
    </section>
  );
}
