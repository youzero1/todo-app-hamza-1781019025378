import clsx from 'clsx';
import type { Filter } from '@/types';

type TodoFiltersProps = {
  filter: Filter;
  onChange: (f: Filter) => void;
  remaining: number;
  onClearCompleted: () => void;
  hasCompleted: boolean;
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function TodoFilters({ filter, onChange, remaining, onClearCompleted, hasCompleted }: TodoFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-slate-600">
      <span>
        <strong className="text-slate-800">{remaining}</strong> item{remaining === 1 ? '' : 's'} left
      </span>

      <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => onChange(f.key)}
            className={clsx(
              'px-3 py-1 rounded-md text-sm font-medium transition-colors',
              filter === f.key
                ? 'bg-brand text-white'
                : 'text-slate-600 hover:bg-slate-100'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={!hasCompleted}
        className="text-sm text-slate-500 hover:text-red-600 disabled:opacity-40 disabled:hover:text-slate-500 transition-colors"
      >
        Clear completed
      </button>
    </div>
  );
}
