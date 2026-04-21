import { useWeather } from '@/contexts/WeatherContext';
import { getWeatherIcon } from '@/lib/weatherApi';
import { X, GitCompare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CompareLocations() {
  const { compareLocations, removeCompareLocation, clearCompare, units } = useWeather();
  
  if (compareLocations.length === 0) return null;

  const tempUnit = units === 'metric' ? '°' : '°F';
  const windUnit = units === 'metric' ? 'km/h' : 'mph';

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5">
          <GitCompare size={14} />
          Compare Locations
        </h3>
        <button
          onClick={clearCompare}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors"
        >
          Clear all
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {compareLocations.map((data, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="metric-card relative"
          >
            <button
              onClick={() => removeCompareLocation(i)}
              className="absolute top-2 right-2 p-1 rounded hover:bg-secondary transition-colors"
            >
              <X size={12} className="text-muted-foreground" />
            </button>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{getWeatherIcon(data.current.weatherCode, data.current.isDay)}</span>
              <div>
                <p className="text-sm font-semibold text-foreground">{data.location.name}</p>
                <p className="text-xs text-muted-foreground">{data.location.country}</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground mb-2">
              {Math.round(data.current.temperature)}{tempUnit}
            </p>
            <div className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
              <span>Humidity: {data.current.humidity}%</span>
              <span>Wind: {Math.round(data.current.windSpeed)} {windUnit}</span>
              <span>UV: {data.current.uvIndex}</span>
              <span>Pressure: {Math.round(data.current.pressure)} hPa</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
