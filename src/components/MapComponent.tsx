import { useEffect } from 'react';
import type { FC } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Provider } from '../types';
import { MapPin, Phone, Globe } from 'lucide-react';

interface MapComponentProps {
  providers: Provider[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const DEFAULT_CENTER: [number, number] = [48.1169, 16.3472];
const DEFAULT_ZOOM = 11;

const MapController: FC<{ selectedProvider: Provider | null }> = ({ selectedProvider }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedProvider) {
      map.flyTo(
        [selectedProvider.location.lat, selectedProvider.location.lng],
        15,
        { duration: 1.5 }
      );
    } else {
      map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 1.5 });
    }
  }, [selectedProvider, map]);

  return null;
};

const createCustomIcon = (category: string, isSelected: boolean) => {
  const isDexa = category === 'DEXA';

  const bgColorClass = isDexa ? 'bg-red-500' : 'bg-blue-500';
  const selectedClass = isSelected ? 'scale-110 ring-4 ring-medical-500/50 z-[1000]' : 'z-[500]';

  const svgIcon = isDexa
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;

  const html = `
    <div class="relative flex items-center justify-center w-10 h-10 rounded-full shadow-lg border-2 border-white transition-transform ${bgColorClass} ${selectedClass}">
      ${svgIcon}
      <div class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 border-r-2 border-b-2 border-white ${bgColorClass}"></div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-leaflet-marker bg-transparent border-none',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -42]
  });
};

export const MapComponent: FC<MapComponentProps> = ({ providers, selectedId, onSelect }) => {
  const selectedProvider = providers.find(p => p.id === selectedId) || null;

  return (
    <div className="h-[50vh] md:h-screen w-full relative z-0">
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        className="w-full h-full z-0"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />

        {providers.map(provider => {
          const isSelected = selectedId === provider.id;

          return (
            <Marker
              key={provider.id}
              position={[provider.location.lat, provider.location.lng]}
              icon={createCustomIcon(provider.category, isSelected)}
              eventHandlers={{
                click: () => onSelect(provider.id)
              }}
            >
              <Popup className="medical-popup font-sans">
                <div className="min-w-[200px]">
                  <h3 className="font-bold text-base mb-1 text-slate-800 leading-tight">{provider.name}</h3>
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded text-white ${provider.category === 'DEXA' ? 'bg-red-500' : 'bg-blue-500'}`}>
                      {provider.category}
                    </span>
                  </div>

                  <div className="text-sm space-y-2 text-slate-600 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="mt-0.5 text-slate-400 shrink-0" />
                      <span className="leading-tight">{provider.address}</span>
                    </div>
                    {provider.contact.phone && (
                      <div className="flex items-center gap-2">
                        <Phone size={16} className="text-slate-400 shrink-0" />
                        <a href={`tel:${provider.contact.phone.replace(/\s/g, '')}`} className="text-medical-600 hover:underline">{provider.contact.phone}</a>
                      </div>
                    )}
                    {provider.contact.website && (
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-slate-400 shrink-0" />
                        <a href={provider.contact.website} target="_blank" rel="noopener noreferrer" className="text-medical-600 hover:underline">Webseite besuchen</a>
                      </div>
                    )}
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="text-xs flex justify-between items-center mb-1.5">
                      <span className="text-slate-500 font-medium">Preis:</span>
                      <span className="font-bold text-medical-700 bg-medical-50 px-2 py-0.5 rounded">{provider.price}</span>
                    </div>
                    <div className="text-xs flex justify-between items-center">
                      <span className="text-slate-500 font-medium">Selbstzahler:</span>
                      <span className="font-medium text-slate-700 bg-slate-200 px-2 py-0.5 rounded">{provider.self_pay}</span>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
        <MapController selectedProvider={selectedProvider} />
      </MapContainer>
    </div>
  );
};
