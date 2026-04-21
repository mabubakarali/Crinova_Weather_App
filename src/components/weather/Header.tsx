import { useWeather } from '@/contexts/WeatherContext';
import { Sun, Moon, Settings } from 'lucide-react';

export default function Header() {
  const { units, setUnits, theme, toggleTheme } = useWeather();

  return (
    <header className="flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-2">
        <span className="text-2xl">☀️</span>
        <h1 className="text-lg font-bold text-foreground font-mono">​Crinova </h1>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
          aria-label="Toggle theme">
          
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <div className="relative">
          <div className="flex items-center gap-1.5 bg-secondary rounded-lg px-3 py-2 text-sm">
            <Settings size={14} className="text-muted-foreground" />
            <select
              value={units}
              onChange={(e) => setUnits(e.target.value as 'metric' | 'imperial')}
              className="bg-transparent text-secondary-foreground outline-none cursor-pointer text-sm">
              
              <option value="metric">Metric (°C, km/h)</option>
              <option value="imperial">Imperial (°F, mph)</option>
            </select>
          </div>
        </div>
      </div>
    </header>);

}