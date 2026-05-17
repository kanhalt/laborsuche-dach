import { useState, useMemo, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { MapComponent } from './components/MapComponent';
import type { Provider, FilterState } from './types';
import data from './data/data.json';
import 'leaflet/dist/leaflet.css';

const INITIAL_PROVIDERS: Provider[] = data as Provider[];

function App() {
  const [filter, setFilter] = useState<FilterState>('all');
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);

  const filteredProviders = useMemo(() => {
    return INITIAL_PROVIDERS.filter((provider) => {
      if (filter === 'all') return true;
      if (filter === 'blood') return provider.category === 'Blutlabor';
      if (filter === 'dexa_body') return provider.services.includes('Body Composition');
      return true;
    });
  }, [filter]);

  const handleFilterChange = useCallback((newFilter: FilterState) => {
    setFilter(newFilter);
    setSelectedProviderId(null);
  }, []);

  const handleSelectProvider = useCallback((id: string) => {
    setSelectedProviderId(id);
  }, []);

  return (
    <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden bg-slate-50 font-sans">
      <Sidebar 
        providers={filteredProviders}
        selectedId={selectedProviderId}
        onSelect={handleSelectProvider}
        currentFilter={filter}
        onFilterChange={handleFilterChange}
      />
      
      <main className="flex-1 h-full relative z-0">
        <MapComponent 
          providers={filteredProviders}
          selectedId={selectedProviderId}
          onSelect={handleSelectProvider}
        />
      </main>
    </div>
  );
}

export default App;
