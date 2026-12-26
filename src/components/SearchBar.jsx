import { useState, useRef, useEffect } from 'react';
import { Search, Camera, LocateFixed, X, Star, MapPin, Loader2 } from 'lucide-react';
import VoiceSearchButton from './VoiceSearchButton';
import ImageUploader from './ImageUploader';
import PlacePhoto from './PlacePhoto';
import { searchPlaces } from '../api/places';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  onSelectPlace,
  onImageSearch,
  onUseLocation,
  imageLoading = false,
  locationLoading = false,
  placeholder = 'Search temples, hill stations, coastal towns...',
  showImageToggle = true,
  showLocationButton = true,
  autoFocus = false,
}) {
  const [internalQuery, setInternalQuery] = useState(value ?? '');
  const [suggestions, setSuggestions] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);
  const wrapperRef = useRef(null);

  const query = value !== undefined ? value : internalQuery;

  const setQuery = (next) => {
    if (onChange) onChange(next);
    else setInternalQuery(next);
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const res = await searchPlaces({ q: query });
        if (!cancelled) setSuggestions(res.results.slice(0, 6));
      } catch {
        if (!cancelled) setSuggestions([]);
      }
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, openDropdown]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setOpenDropdown(false);
    setVoiceNote('');
    onSubmit?.(query);
  };

  const handleVoiceResult = (transcript, err) => {
    if (err) {
      setVoiceNote(err);
      return;
    }
    if (transcript) {
      setQuery(transcript);
      setVoiceNote('Transcript captured — edit if needed, then press Enter or Search.');
      setOpenDropdown(true);
    }
  };

  const handlePhotoUpload = async (file) => {
    if (!onImageSearch) return;
    await onImageSearch(file);
    setShowImagePanel(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full space-y-2">
      <div className="relative">
        <form
          onSubmit={handleFormSubmit}
          className="flex items-center gap-2 rounded-full border border-[#17211E]/14 bg-white/96 p-1.5 pl-4 shadow-[0_10px_30px_-14px_rgba(23,33,30,0.22)] backdrop-blur-md focus-within:border-[#1F5A52]/60 focus-within:ring-2 focus-within:ring-[#1F5A52]/12 transition"
        >
        <Search className="h-4 w-4 shrink-0 text-[#52615B]" />
        <input
          type="text"
          value={query}
          autoFocus={autoFocus}
          onFocus={() => setOpenDropdown(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpenDropdown(true);
          }}
          placeholder={voiceActive ? 'Listening... speak a destination' : placeholder}
          className="flex-1 min-w-0 bg-transparent py-1.5 text-sm text-[#17211E] placeholder:text-[#7D8A84] focus:outline-none"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setVoiceNote('');
            }}
            aria-label="Clear search"
            className="rounded-full p-1 text-[#7D8A84] hover:bg-[#F3EFE6] hover:text-[#17211E] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        <VoiceSearchButton
          onTranscript={handleVoiceResult}
          onListeningChange={setVoiceActive}
        />

        {showImageToggle && (
          <button
            type="button"
            onClick={() => setShowImagePanel((s) => !s)}
            title="Search by photo"
            aria-label="Search by photo"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition cursor-pointer ${
              showImagePanel
                ? 'bg-[#1F5A52] text-white'
                : 'bg-[#F3EFE6] text-[#17211E] hover:bg-[#E6DFD1]'
            }`}
          >
            <Camera className="h-4 w-4" />
          </button>
        )}

        {showLocationButton && onUseLocation && (
          <button
            type="button"
            onClick={onUseLocation}
            disabled={locationLoading}
            title="Use my location as start point"
            aria-label="Use my location"
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F3EFE6] px-3 text-xs font-semibold text-[#17211E] hover:bg-[#E6DFD1] transition shrink-0 cursor-pointer disabled:opacity-60"
          >
            {locationLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1F5A52]" />
            ) : (
              <LocateFixed className="h-3.5 w-3.5 text-[#1F5A52]" />
            )}
            <span className="hidden md:inline">Near me</span>
          </button>
        )}

          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#17211E] px-4 text-xs font-semibold text-white hover:bg-[#1F5A52] transition shrink-0 cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Autocomplete Suggestions anchored directly beneath the input bar */}
        {openDropdown && suggestions.length > 0 && !showImagePanel && (
          <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-[#17211E]/12 bg-white shadow-[0_18px_40px_-16px_rgba(23,33,30,0.28)]">
            <div className="px-3.5 py-2 border-b border-[#17211E]/8 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52615B]">
                {query ? 'Matching destinations' : 'Popular heritage places'}
              </span>
              <span className="text-[11px] text-[#7D8A84]">{suggestions.length} found</span>
            </div>
            <ul className="divide-y divide-[#17211E]/6 max-h-72 overflow-y-auto soft-scroll">
              {suggestions.map((place) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDropdown(false);
                      setQuery(place.short_name || place.name);
                      onSelectPlace?.(place);
                    }}
                    className="flex w-full items-center gap-3 px-3.5 py-2.5 text-left hover:bg-[#F3EFE6]/70 transition cursor-pointer"
                  >
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#EAE4D9]">
                      <PlacePhoto
                        src={place.photo_url}
                        alt={place.short_name}
                        accent={place.accent}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#17211E] truncate">{place.name}</p>
                      <p className="text-xs text-[#52615B] flex items-center gap-1.5">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">{place.city}</span>
                        <span>·</span>
                        <span>{place.category}</span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#17211E] tabular-nums shrink-0">
                      <Star className="h-3 w-3 fill-[#F4C462] text-[#F4C462]" />
                      {Number(place.rating || 0).toFixed(1)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {voiceNote && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#1F5A52]/20 bg-[#1F5A52]/8 px-3.5 py-2 text-xs text-[#17211E]">
          <span>{voiceNote}</span>
          <button
            type="button"
            onClick={() => setVoiceNote('')}
            className="text-[#52615B] hover:text-[#17211E] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Expandable Photo Upload Drawer */}
      {showImagePanel && (
        <div className="relative z-40">
          <ImageUploader
            compact
            loading={imageLoading}
            onUpload={handlePhotoUpload}
            onClose={() => setShowImagePanel(false)}
          />
        </div>
      )}
    </div>
  );
}
