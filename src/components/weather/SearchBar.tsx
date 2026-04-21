import { useState, useEffect, useRef } from 'react';
import { useWeather } from '@/contexts/WeatherContext';
import { searchLocations, GeoLocation } from '@/lib/weatherApi';
import { Search, Mic, MicOff, MapPin, LocateFixed } from 'lucide-react';

export default function SearchBar() {
  const { searchQuery, setSearchQuery, selectLocation, performSearch, useMyLocation, locating } = useWeather();
  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const results = await searchLocations(searchQuery);
      setSuggestions(results);
      setShowSuggestions(true);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [searchQuery]);

  const handleSelect = (loc: GeoLocation) => {
    selectLocation(loc);
    setShowSuggestions(false);
  };

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice search not supported in this browser');
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
    };
    recognition.start();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    performSearch();
  };

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search for a place..."
            className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-secondary text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
          />
          <button
            type="button"
            onClick={handleVoiceSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Voice search"
          >
            {isListening ? <MicOff size={16} className="text-destructive" /> : <Mic size={16} />}
          </button>
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
        <button
          type="button"
          onClick={useMyLocation}
          disabled={locating}
          className="p-2.5 rounded-lg bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent transition-colors disabled:opacity-50"
          aria-label="Use my location"
          title="Use my location"
        >
          <LocateFixed size={16} className={locating ? 'animate-spin' : ''} />
        </button>
      </form>
      
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full mt-1 w-full bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden animate-fade-in">
          {suggestions.map((loc, i) => (
            <button
              key={i}
              onClick={() => handleSelect(loc)}
              className="w-full flex items-center gap-2 px-4 py-3 text-sm text-foreground hover:bg-secondary transition-colors text-left"
            >
              <MapPin size={14} className="text-muted-foreground shrink-0" />
              <span>{loc.name}{loc.admin1 ? `, ${loc.admin1}` : ''}, {loc.country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
