import { useWeather } from '@/contexts/WeatherContext';
import { getWeatherIcon } from '@/lib/weatherApi';

export default function HourlyForecast() {
  const { weatherData, units, selectedDayIndex } = useWeather();
  if (!weatherData) return null;

  const tempUnit = units === 'metric' ? '°' : '°F';
  const selectedDate = weatherData.daily[selectedDayIndex]?.date;
  const dayName = selectedDate
    ? new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long' })
    : 'Today';

  // Filter hourly data for selected day
  const hoursForDay = weatherData.hourly.filter(h => h.time.startsWith(selectedDate));
  // Show from current hour if today, otherwise all hours
  const now = new Date();
  const currentHour = now.getHours();
  const isToday = selectedDayIndex === 0;
  const displayHours = isToday
    ? hoursForDay.filter(h => new Date(h.time).getHours() >= currentHour).slice(0, 8)
    : hoursForDay.filter((_, i) => i % 3 === 0).slice(0, 8);

  return (
    <div className="hourly-panel h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Hourly Forecast</h3>
        <span className="text-xs bg-secondary px-2 py-1 rounded text-secondary-foreground">{dayName}</span>
      </div>
      <div className="space-y-2">
        {displayHours.map((hour) => {
          const time = new Date(hour.time);
          const timeStr = time.toLocaleTimeString('en-US', { hour: 'numeric', minute: undefined });
          return (
            <div
              key={hour.time}
              className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{getWeatherIcon(hour.weatherCode, hour.isDay)}</span>
                <span className="text-sm text-muted-foreground">{timeStr}</span>
              </div>
              <span className="text-sm font-semibold text-foreground">{Math.round(hour.temperature)}{tempUnit}</span>
            </div>
          );
        })}
        {displayHours.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-4">No hourly data available</p>
        )}
      </div>
    </div>
  );
}
