import { useWeather } from '@/contexts/WeatherContext';
import { getWeatherIcon } from '@/lib/weatherApi';
import { motion } from 'framer-motion';

export default function DailyForecast() {
  const { weatherData, units, selectedDayIndex, setSelectedDayIndex } = useWeather();
  if (!weatherData) return null;

  const tempUnit = units === 'metric' ? '°' : '°F';

  return (
    <div>
      <h3 className="text-sm font-semibold text-muted-foreground mb-3">Daily Forecast</h3>
      <div className="grid grid-cols-7 gap-2">
        {weatherData.daily.map((day, i) => {
          const date = new Date(day.date);
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const isSelected = i === selectedDayIndex;

          return (
            <motion.button
              key={day.date}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedDayIndex(i)}
              className={`daily-card cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
            >
              <p className="text-xs font-medium text-muted-foreground mb-1">{dayName}</p>
              <span className="text-2xl block mb-1">{getWeatherIcon(day.weatherCode)}</span>
              <div className="flex justify-center gap-1 text-xs">
                <span className="font-semibold text-foreground">{Math.round(day.tempMax)}{tempUnit}</span>
                <span className="text-muted-foreground">{Math.round(day.tempMin)}{tempUnit}</span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
