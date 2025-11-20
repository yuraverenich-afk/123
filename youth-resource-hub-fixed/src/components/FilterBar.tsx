import React from 'react';
import type { ResourceCategory } from '../types/resource';

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: ResourceCategory | 'All';
  onCategoryChange: (category: ResourceCategory | 'All') => void;
  onlyFosterAlumni: boolean;
  onOnlyFosterAlumniChange: (value: boolean) => void;
}

const categories: (ResourceCategory | 'All')[] = [
  'All',
  'Housing',
  'Employment',
  'Education',
  'Mental Health',
  'Physical Health',
  'Legal',
  'Life Skills',
  'Financial Assistance',
  'Other',
];

const FilterBar: React.FC<FilterBarProps> = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  onlyFosterAlumni,
  onOnlyFosterAlumniChange,
}) => {
  return (
    <section className="mb-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex-1">
          <label
            htmlFor="search"
            className="block text-sm font-medium text-slate-700"
          >
            Search by keyword
          </label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Search by keyword (e.g., housing, job training, counseling)"
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus-ring"
          />
        </div>
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-slate-700"
          >
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={e =>
              onCategoryChange(e.target.value as ResourceCategory | 'All')
            }
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus-ring"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All categories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <input
          id="foster-toggle"
          type="checkbox"
          checked={onlyFosterAlumni}
          onChange={e => onOnlyFosterAlumniChange(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-teal-600 focus-ring"
        />
        <label htmlFor="foster-toggle" className="text-sm text-slate-700">
          Show only programs that specifically mention foster-care alumni
        </label>
      </div>
    </section>
  );
};

export default FilterBar;