import { useWeather } from '@/contexts/WeatherContext';
import { Thermometer, Droplets, Wind, CloudRain, Eye, Gauge, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WeatherMetrics() {
  const { weatherData, units } = useWeather();
  if (!weatherData) return null;

  const { current, daily } = weatherData;
  const tempUnit = units === 'metric' ? '°' : '°F';
  const windUnit = units === 'metric' ? 'km/h' : 'mph';
  const precipUnit = units === 'metric' ? 'mm' : 'in';
  const today = daily[0];

  const metrics = [
    { icon: Thermometer, label: 'Feels Like', value: `${Math.round(current.apparentTemperature)}${tempUnit}` },
    { icon: Droplets, label: 'Humidity', value: `${current.humidity}%` },
    { icon: Wind, label: 'Wind', value: `${Math.round(current.windSpeed)} ${windUnit}` },
    { icon: CloudRain, label: 'Precipitation', value: `${current.precipitation} ${precipUnit}` },
    { icon: Sun, label: 'UV Index', value: `${current.uvIndex}` },
    { icon: Eye, label: 'Visibility', value: `${Math.round(current.visibility / 1000)} km` },
    { icon: Gauge, label: 'Pressure', value: `${Math.round(current.pressure)} hPa` },
  ];

  const sunriseTime = today ? new Date(today.sunrise).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '';
  const sunsetTime = today ? new Date(today.sunset).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : '';

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {metrics.slice(0, 4).map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="metric-card"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <m.icon size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{m.label}</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{m.value}</p>
          </motion.div>
        ))}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {metrics.slice(4).map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i + 4) * 0.05 }}
            className="metric-card"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <m.icon size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{m.label}</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{m.value}</p>
          </motion.div>
        ))}
        {today && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="metric-card"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <Sun size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Sunrise / Sunset</span>
            </div>
            <p className="text-sm font-semibold text-foreground">🌅 {sunriseTime}</p>
            <p className="text-sm font-semibold text-foreground">🌇 {sunsetTime}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
