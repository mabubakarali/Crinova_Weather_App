import { useWeather } from '@/contexts/WeatherContext';
import { getWeatherIcon, getWeatherDescription, getWeatherBackground } from '@/lib/weatherApi';
import { Star, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CurrentWeather() {
  const { weatherData, units, toggleFavorite, isFavorite, addCompareLocation } = useWeather();
  if (!weatherData) return null;

  const { current, location } = weatherData;
  const icon = getWeatherIcon(current.weatherCode, current.isDay);
  const desc = getWeatherDescription(current.weatherCode);
  const bgClass = getWeatherBackground(current.weatherCode, current.isDay);
  const tempUnit = units === 'metric' ? '°C' : '°F';
  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className={`relative rounded-2xl p-6 overflow-hidden animate-pulse-glow ${bgClass}`}
    >
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary-foreground/30 animate-float" />
      <div className="absolute bottom-8 left-1/3 w-1.5 h-1.5 rounded-full bg-primary-foreground/20 animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold text-primary-foreground">{location.name}, {location.country}</h2>
            <button
              onClick={() => toggleFavorite(location)}
              className="transition-transform hover:scale-110"
              aria-label="Toggle favorite"
            >
              <Star
                size={18}
                className={isFavorite(location) ? 'star-favorite fill-current' : 'text-primary-foreground/50'}
              />
            </button>
            <button
              onClick={() => addCompareLocation(location)}
              className="p-1 rounded bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              aria-label="Add to compare"
              title="Add to compare"
            >
              <Plus size={14} className="text-primary-foreground" />
            </button>
          </div>
          <p className="text-sm text-primary-foreground/70">{dateStr}</p>
          <p className="text-sm text-primary-foreground/70 mt-1">{desc}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-5xl">{icon}</span>
          <span className="text-6xl font-light text-primary-foreground">
            {Math.round(current.temperature)}{tempUnit}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
