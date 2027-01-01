'use client';

import {
  countActive,
  facetOptions,
  type ActiveFilters,
  type FilterGroup,
} from '@/lib/filters';
import { PATHWAYS } from '@/data/pathways';

interface FilterPillsProps {
  active: ActiveFilters;
  onToggle: (group: FilterGroup, value: string) => void;
  onClear: () => void;
}

// The library is organized into six reading pathways; the filter bar is those
// pathways, each with its emoji, description, and live book count.
const PATHWAY_OPTIONS = facetOptions('pathway');
const PATHWAY_META = new Map(PATHWAYS.map((p) => [p.name, p]));

/** The pathway filter bar: six rich cards, each a toggleable filter. */
export default function FilterPills({ active, onToggle, onClear }: FilterPillsProps) {
  const activeCount = countActive(active);

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/50">
          Reading pathways
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {PATHWAY_OPTIONS.map((opt) => {
            const meta = PATHWAY_META.get(opt.value);
            const isActive = active.pathway.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onToggle('pathway', opt.value)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                  isActive
                    ? 'border-spark-deep bg-spark/15 shadow-sm ring-1 ring-spark-deep/30'
                    : 'border-ink/10 bg-white/70 hover:border-spark/60 hover:bg-spark/5'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-ink">
                    <span aria-hidden className="mr-1.5">
                      {meta?.emoji}
                    </span>
                    {opt.value}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                      isActive ? 'bg-spark-deep text-white' : 'bg-ink/5 text-ink/50'
                    }`}
                  >
                    {opt.count}
                  </span>
                </span>
                <span className="mt-1 block text-sm leading-snug text-ink/60">
                  {meta?.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="text-base font-medium text-spark-deep underline-offset-2 hover:underline"
        >
          Clear all filters ({activeCount})
        </button>
      )}
    </div>
  );
}
