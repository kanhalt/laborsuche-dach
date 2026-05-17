import type { FC } from 'react';
import type { FilterState } from '../types';

interface FilterBarProps {
  currentFilter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export const FilterBar: FC<FilterBarProps> = ({ currentFilter, onFilterChange }) => {
  return (
    <div className="flex flex-col gap-2 p-4 bg-white border-b border-slate-200">
      <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Filter</h2>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onFilterChange('all')}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
            currentFilter === 'all' 
              ? 'bg-medical-600 text-white shadow-md' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Alle anzeigen
        </button>

        <button
          onClick={() => onFilterChange('blood')}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
            currentFilter === 'blood' 
              ? 'bg-blue-600 text-white shadow-md' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Nur Blutlabor
        </button>

        <button
          onClick={() => onFilterChange('dexa_body')}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
            currentFilter === 'dexa_body' 
              ? 'bg-red-600 text-white shadow-md' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          DEXA Body Composition
        </button>
      </div>
    </div>
  );
};
