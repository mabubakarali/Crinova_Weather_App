import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { WeatherData, GeoLocation, fetchWeather, searchLocations } from '@/lib/weatherApi';

export type Units = 'metric' | 'imperial';

interface WeatherContextType {
  weatherData: WeatherData | null;
  loading: boolean;
  error: string | null;
  units: Units;
  setUnits: (u: Units) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  searchResults: GeoLocation[];
  selectLocation: (loc: GeoLocation) => void;
  performSearch: () => void;
  favorites: GeoLocation[];
  toggleFavorite: (loc: GeoLocation) => void;
  isFavorite: (loc: GeoLocation) => boolean;
  compareLocations: WeatherData[];
  addCompareLocation: (loc: GeoLocation) => void;
  removeCompareLocation: (index: number) => void;
  clearCompare: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  selectedDayIndex: number;
  setSelectedDayIndex: (i: number) => void;
  useMyLocation: () => void;
  locating: boolean;
}

const WeatherContext = createContext<WeatherContextType | null>(null);

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used within WeatherProvider');
  return ctx;
}

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [units, setUnits] = useState<Units>('metric');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<GeoLocation[]>([]);
  const [favorites, setFavorites] = useState<GeoLocation[]>(() => {
    const saved = localStorage.getItem('weather-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [compareLocations, setCompareLocations] = useState<WeatherData[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    localStorage.setItem('weather-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  const loadWeather = useCallback(async (loc: GeoLocation, u: Units = units) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(loc.latitude, loc.longitude, u);
      setWeatherData({ ...data, location: loc });
      setSelectedDayIndex(0);

      // Auto theme based on time of day
      if (data.current && !data.current.isDay && theme !== 'dark') {
        setTheme('dark');
      }
    } catch {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  }, [units, theme]);

  // Geolocation on first visit — load default immediately, then upgrade if geolocation succeeds
  useEffect(() => {
    const defaultLoc: GeoLocation = { name: 'Berlin', country: 'Germany', latitude: 52.52, longitude: 13.41 };
    loadWeather(defaultLoc);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const loc: GeoLocation = {
            name: 'Your Location',
            country: '',
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          try {
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json&accept-language=en`
            );
            const data = await res.json();
            if (data?.address) {
              loc.name = data.address.city || data.address.town || data.address.village || data.address.state || 'Your Location';
              loc.country = data.address.country || '';
            }
          } catch {}
          loadWeather(loc);
        },
        () => { /* keep default */ },
        { timeout: 5000 }
      );
    }
  }, []);

  // Reload when units change
  useEffect(() => {
    if (weatherData?.location) {
      loadWeather(weatherData.location, units);
    }
  }, [units]);

  const performSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    try {
      const results = await searchLocations(searchQuery);
      setSearchResults(results);
      if (results.length > 0) {
        selectLocation(results[0]);
      }
    } catch {
      setError('Search failed');
    }
  }, [searchQuery]);

  const selectLocation = useCallback((loc: GeoLocation) => {
    setSearchResults([]);
    setSearchQuery('');
    loadWeather(loc);
  }, [loadWeather]);

  const toggleFavorite = useCallback((loc: GeoLocation) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.latitude === loc.latitude && f.longitude === loc.longitude);
      if (exists) return prev.filter(f => !(f.latitude === loc.latitude && f.longitude === loc.longitude));
      return [...prev, loc];
    });
  }, []);

  const isFavorite = useCallback((loc: GeoLocation) => {
    return favorites.some(f => f.latitude === loc.latitude && f.longitude === loc.longitude);
  }, [favorites]);

  const addCompareLocation = useCallback(async (loc: GeoLocation) => {
    try {
      const data = await fetchWeather(loc.latitude, loc.longitude, units);
      setCompareLocations(prev => [...prev, { ...data, location: loc }]);
    } catch {}
  }, [units]);

  const removeCompareLocation = useCallback((index: number) => {
    setCompareLocations(prev => prev.filter((_, i) => i !== index));
  }, []);

  const clearCompare = useCallback(() => setCompareLocations([]), []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const loc: GeoLocation = {
          name: 'Your Location',
          country: '',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json&accept-language=en`
          );
          const data = await res.json();
          if (data?.address) {
            loc.name = data.address.city || data.address.town || data.address.village || data.address.state || 'Your Location';
            loc.country = data.address.country || '';
          }
        } catch {}
        setLocating(false);
        loadWeather(loc);
      },
      () => {
        setLocating(false);
        setError('Location access denied');
      },
      { timeout: 5000 }
    );
  }, [loadWeather]);

  return (
    <WeatherContext.Provider value={{
      weatherData, loading, error, units, setUnits,
      searchQuery, setSearchQuery, searchResults,
      selectLocation, performSearch,
      favorites, toggleFavorite, isFavorite,
      compareLocations, addCompareLocation, removeCompareLocation, clearCompare,
      theme, toggleTheme, selectedDayIndex, setSelectedDayIndex,
      useMyLocation, locating,
    }}>
      {children}
    </WeatherContext.Provider>
  );
}
