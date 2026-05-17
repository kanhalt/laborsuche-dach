import type { FC } from 'react';
import type { Provider } from '../types';
import { MapPin, Phone, Globe, Activity, Droplet } from 'lucide-react';

interface ProviderCardProps {
  provider: Provider;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const ProviderCard: FC<ProviderCardProps> = ({ provider, isSelected, onSelect }) => {
  const isDexa = provider.category === 'DEXA';
  
  return (
    <div 
      onClick={() => onSelect(provider.id)}
      className={`p-4 border-b border-slate-100 cursor-pointer transition-all hover:bg-slate-50 ${
        isSelected ? 'bg-medical-50 border-l-4 border-l-medical-500' : 'border-l-4 border-l-transparent'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-slate-900 text-lg">{provider.name}</h3>
        <span className={`inline-flex items-center justify-center p-1.5 rounded-md ${
          isDexa ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
        }`}>
          {isDexa ? <Activity size={18} /> : <Droplet size={18} />}
        </span>
      </div>
      
      <div className="space-y-2 text-sm text-slate-600">
        <div className="flex items-start gap-2">
          <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <span>{provider.address}</span>
        </div>
        
        {provider.contact.phone && (
          <div className="flex items-center gap-2">
            <Phone size={16} className="shrink-0 text-slate-400" />
            <a href={`tel:${provider.contact.phone.replace(/\s/g, '')}`} className="hover:text-medical-600">
              {provider.contact.phone}
            </a>
          </div>
        )}
        
        {provider.contact.website && (
          <div className="flex items-center gap-2">
            <Globe size={16} className="shrink-0 text-slate-400" />
            <a href={provider.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-medical-600 truncate">
              {new URL(provider.contact.website).hostname.replace('www.', '')}
            </a>
          </div>
        )}
      </div>
      
      <div className="mt-3 pt-3 border-t border-slate-100">
        <div className="flex flex-wrap gap-1 mb-2">
          {provider.services.map((service, idx) => (
            <span key={idx} className="inline-block px-2 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-md">
              {service}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center text-xs font-medium mt-3">
          <span className="text-slate-500 bg-slate-100 px-2 py-1 rounded">Selbstzahler: {provider.self_pay}</span>
          <div className="flex flex-col items-end">
            <span className="text-medical-600 bg-medical-50 px-2 py-1 rounded">{provider.price}</span>
            {provider.price_description && (
              <span className="text-slate-400 text-[10px] mt-1 text-right">{provider.price_description}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
