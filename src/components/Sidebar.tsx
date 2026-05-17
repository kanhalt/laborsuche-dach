import type { FC } from 'react';
import type { Provider, FilterState } from '../types';
import { FilterBar } from './FilterBar';
import { ProviderCard } from './ProviderCard';
import { Stethoscope } from 'lucide-react';

interface SidebarProps {
  providers: Provider[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  currentFilter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export const Sidebar: FC<SidebarProps> = ({ 
  providers, 
  selectedId, 
  onSelect, 
  currentFilter, 
  onFilterChange 
}) => {
  return (
    <div className="w-full md:w-96 lg:w-[400px] h-[50vh] md:h-screen flex flex-col bg-white shadow-xl z-10 shrink-0 relative border-r border-slate-200">
      <div className="p-4 bg-medical-600 text-white flex items-center gap-3 shadow-sm z-20 shrink-0">
        <div className="bg-white/20 p-2 rounded-lg">
          <Stethoscope size={24} className="text-white" />
        </div>
        <div>
          <h1 className="font-bold text-xl leading-tight">Laborsuche DACH</h1>
          <p className="text-medical-100 text-xs font-medium">Gesundheits-Untersuchungen Wien</p>
        </div>
      </div>
      
      <div className="shrink-0">
        <FilterBar currentFilter={currentFilter} onFilterChange={onFilterChange} />
      </div>
      
      <div className="flex-1 overflow-y-auto bg-slate-50">
        <div className="p-4 text-sm text-slate-500 font-medium border-b border-slate-200 bg-white sticky top-0 z-10">
          {providers.length} {providers.length === 1 ? 'Ergebnis' : 'Ergebnisse'} gefunden
        </div>
        <div className="flex flex-col bg-white">
          {providers.length > 0 ? (
            providers.map((provider) => (
              <ProviderCard 
                key={provider.id}
                provider={provider}
                isSelected={selectedId === provider.id}
                onSelect={onSelect}
              />
            ))
          ) : (
            <div className="p-8 text-center text-slate-500">
              Keine Anbieter für diese Filterkriterien gefunden.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
