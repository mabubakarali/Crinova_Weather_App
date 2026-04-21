import { useWeather } from '@/contexts/WeatherContext';
import { Star, MapPin } from 'lucide-react';

export default function Favorites() {
  const { favorites, selectLocation, toggleFavorite } = useWeather();
  
  if (favorites.length === 0) return null;

  return (
    <div className="mt-4">
      <h3 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-1.5">
        <Star size={14} className="star-favorite" />
        Saved Locations
      </h3>
      <div className="flex flex-wrap gap-2">
        {favorites.map((loc, i) => (
          <button
            key={i}
            onClick={() => selectLocation(loc)}
            className="group flex items-center gap-1.5 bg-secondary rounded-lg px-3 py-1.5 text-sm text-secondary-foreground hover:bg-secondary/80 transition-colors"
          >
            <MapPin size={12} className="text-muted-foreground" />
            <span>{loc.name}</span>
            <button
              onClick={(e) => { e.stopPropagation(); toggleFavorite(loc); }}
              className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
              aria-label="Remove favorite"
            >
              ×
            </button>
          </button>
        ))}
      </div>
    </div>
  );
}
