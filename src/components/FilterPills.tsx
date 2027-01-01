'use client';

import Pill from './Pill';
import {
  countActive,
  facetOptions,
  type ActiveFilters,
  type FilterGroup,
} from '@/lib/filters';

interface FilterPillsProps {
  active: ActiveFilters;
  onToggle: (group: FilterGroup, value: string) => void;
  onClear: () => void;
}

// The filter bar shows themes only (one-word labels + book counts); the genre
// and award groups were removed to keep browsing simple.
const THEME_OPTIONS = facetOptions('theme');

/** The theme filter bar: a space-filling grid of one-word pills with counts. */
export default function FilterPills({ active, onToggle, onClear }: FilterPillsProps) {
  const activeCount = countActive(active);

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/50">
          Theme
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {THEME_OPTIONS.map((opt) => (
            <Pill
              key={opt.value}
              block
              count={opt.count}
              title={opt.value}
              active={active.theme.includes(opt.value)}
              onClick={() => onToggle('theme', opt.value)}
            >
              {opt.short}
            </Pill>
          ))}
        </div>
      </div>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-spark-deep underline-offset-2 hover:underline"
        >
          Clear all filters ({activeCount})
        </button>
      )}
    </div>
  );
}
