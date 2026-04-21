import { useWeather } from '@/contexts/WeatherContext';
import { useMemo } from 'react';

export default function AnimatedBackground() {
  const { weatherData } = useWeather();
  
  const particles = useMemo(() => {
    if (!weatherData) return null;
    const code = weatherData.current.weatherCode;
    const isRain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95;
    const isSnow = (code >= 71 && code <= 77) || (code >= 85 && code <= 86);
    
    if (isRain) {
      return Array.from({ length: 30 }, (_, i) => (
        <div
          key={i}
          className="absolute w-0.5 bg-primary/20 rounded-full"
          style={{
            height: `${Math.random() * 20 + 10}px`,
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}%`,
            animation: `rain-drop ${Math.random() * 1 + 0.5}s linear infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      ));
    }
    
    if (isSnow) {
      return Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-foreground/10 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}%`,
            animation: `snow-fall ${Math.random() * 3 + 2}s linear infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ));
    }
    
    return null;
  }, [weatherData?.current.weatherCode]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles}
    </div>
  );
}
