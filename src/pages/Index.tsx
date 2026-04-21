import { WeatherProvider, useWeather } from '@/contexts/WeatherContext';
import Header from '@/components/weather/Header';
import SearchBar from '@/components/weather/SearchBar';
import CurrentWeather from '@/components/weather/CurrentWeather';
import WeatherMetrics from '@/components/weather/WeatherMetrics';
import DailyForecast from '@/components/weather/DailyForecast';
import HourlyForecast from '@/components/weather/HourlyForecast';
import Favorites from '@/components/weather/Favorites';
import CompareLocations from '@/components/weather/CompareLocations';
import AnimatedBackground from '@/components/weather/AnimatedBackground';
import LoadingSpinner from '@/components/weather/LoadingSpinner';

function WeatherApp() {
  const { loading, error } = useWeather();

  return (
    <div className="min-h-screen bg-background relative">
      <AnimatedBackground />
      <div className="relative z-10 max-w-5xl mx-auto pb-10">
        <Header />
        
        <div className="px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-center text-foreground mb-6 mt-2">
            How's the sky looking today?
          </h2>
          
          <SearchBar />
          <Favorites />

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
              {error}
            </div>
          )}

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
                <div className="space-y-4">
                  <CurrentWeather />
                  <WeatherMetrics />
                  <DailyForecast />
                </div>
                <div>
                  <HourlyForecast />
                </div>
              </div>
              <CompareLocations />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <WeatherProvider>
      <WeatherApp />
    </WeatherProvider>
  );
}
