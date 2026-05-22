import { Search, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { FilterType } from '@/types';

type FilterBarProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  completedCount: number;
  onClearCompleted: () => void;
};

const filters: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({
  filter,
  setFilter,
  searchQuery,
  setSearchQuery,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-5 flex flex-col gap-3">
      <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
        <Search size={16} className="text-gray-300" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
          placeholder="Search todos..."
          className="flex-1 text-sm text-gray-700 placeholder-gray-300 focus:outline-none"
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={clsx(
                'px-4 py-1.5 rounded-lg text-sm font-medium transition-colors',
                filter === f.value
                  ? 'bg-indigo-500 text-white shadow'
                  : 'text-gray-500 hover:bg-gray-100'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-600 transition-colors"
          >
            <Trash2 size={13} />
            Clear completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
