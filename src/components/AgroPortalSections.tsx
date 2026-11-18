import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CloudSun,
  MapPin,
  Droplets,
  Wind,
  CloudRain,
  RefreshCw,
  BookOpenText,
  Newspaper,
  Tractor,
  GraduationCap,
  Search,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Bookmark,
  Bug,
  Lightbulb,
  AlertTriangle,
  ShieldCheck,
  LocateFixed,
  X,
  Calculator,
  Sprout,
  FlaskConical,
  LayoutDashboard,
  NotebookPen,
  Store
} from 'lucide-react';
import { Crop, Pest, Disease, FarmingTip, SectionType } from '../types';
import {
  AGRICULTURAL_GLOSSARY,
  LATEST_AGRO_ARTICLES,
  SEASONAL_CALENDARS,
  GlossaryTerm
} from '../data/agroContent';
import {
  AgroWeatherLocation,
  AgroWeatherSnapshot,
  PRESET_AGRO_LOCATIONS,
  buildFarmingWeatherAlerts,
  describeWeatherCode,
  fetchAgroWeather,
  reverseGeocodeCoordinates,
  searchAgroLocations
} from '../utils/agroWeather';
import {
  CropSeasonFilter,
  SEASON_FILTERS,
  extractCropSeasons,
  filterCropsBySeason
} from '../utils/cropFilters';
import { PestDiseaseSection } from './PestDiseaseSection';
import { FarmingTipsSection } from './FarmingTipsSection';
import { StudentCornerTable } from './StudentCornerTable';

const FALLBACK_CROP_IMG =
  'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80';

/* 1. LIVE AGRICULTURAL WEATHER SECTION (Open-Meteo + Browser Geolocation + Manual City Search) */
interface WeatherAdvisorySectionProps {
  embedded?: boolean;
  onOpenFullWeather?: () => void;
}

export const WeatherAdvisorySection: React.FC<WeatherAdvisorySectionProps> = ({
  embedded = false
}) => {
  const [selectedLoc, setSelectedLoc] = useState<AgroWeatherLocation>(PRESET_AGRO_LOCATIONS[0]);
  const [snapshot, setSnapshot] = useState<AgroWeatherSnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [permissionNotice, setPermissionNotice] = useState<string | null>(null);
  const [locationQuery, setLocationQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<AgroWeatherLocation[]>([]);
  const [searchingLocation, setSearchingLocation] = useState<boolean>(false);
  const [locationSearchError, setLocationSearchError] = useState<string | null>(null);
  const autoDetectRanRef = useRef<boolean>(false);

  const loadWeather = async (loc: AgroWeatherLocation) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchAgroWeather(loc);
      setSnapshot(data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach live weather feed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadWeather(selectedLoc);
  }, [selectedLoc]);

  const detectCurrentLocation = (userTriggered: boolean) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      if (userTriggered) {
        setPermissionNotice('Browser location is unavailable here. Search or select your location manually below.');
      }
      return;
    }

    if (userTriggered) {
      setLoading(true);
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        setPermissionNotice(null);
        const resolved = await reverseGeocodeCoordinates(lat, lon);
        setSelectedLoc({
          id: 'current-gps',
          name: resolved.name,
          region: resolved.region,
          latitude: lat,
          longitude: lon,
          source: 'gps'
        });
      },
      () => {
        if (userTriggered) {
          setLoading(false);
        }
        setPermissionNotice(
          'Location permission was denied or unavailable. Select an agricultural hub or search your city/town manually below.'
        );
      },
      { timeout: 7000, maximumAge: 300000 }
    );
  };

  // Automatically attempt location detection on load when supported
  useEffect(() => {
    if (autoDetectRanRef.current) return;
    autoDetectRanRef.current = true;

    if (typeof navigator === 'undefined' || !navigator.geolocation) return;

    if (navigator.permissions && typeof navigator.permissions.query === 'function') {
      navigator.permissions
        .query({ name: 'geolocation' as PermissionName })
        .then((status) => {
          if (status.state === 'granted') {
            detectCurrentLocation(false);
          } else if (status.state === 'prompt') {
            detectCurrentLocation(false);
          } else {
            setPermissionNotice(
              'Location permission is disabled. Choose an agricultural hub or search your location manually below.'
            );
          }
        })
        .catch(() => {
          detectCurrentLocation(false);
        });
    } else {
      detectCurrentLocation(false);
    }
  }, []);

  const handleManualLocationSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = locationQuery.trim();
    if (q.length < 2) {
      setLocationSearchError('Enter at least 2 characters (e.g. Nashik, Bhopal, Jaipur).');
      return;
    }
    setSearchingLocation(true);
    setLocationSearchError(null);
    try {
      const results = await searchAgroLocations(q);
      setSearchResults(results);
      if (results.length === 0) {
        setLocationSearchError(`No locations found matching "${q}". Try a nearby district or city name.`);
      }
    } catch (err) {
      setLocationSearchError(err instanceof Error ? err.message : 'Unable to search locations right now.');
    } finally {
      setSearchingLocation(false);
    }
  };

  const handleSelectManualLocation = (loc: AgroWeatherLocation) => {
    setSelectedLoc(loc);
    setSearchResults([]);
    setLocationQuery('');
    setPermissionNotice(null);
    setLocationSearchError(null);
  };

  const condition = snapshot ? describeWeatherCode(snapshot.weatherCode) : null;
  const alerts = snapshot ? buildFarmingWeatherAlerts(snapshot) : [];
  const HeadingTag = embedded ? 'h2' : 'h1';

  return (
    <section
      className={
        embedded
          ? 'py-12 sm:py-16 bg-white border-y border-[#E5E8DD]'
          : 'py-10 sm:py-14 bg-[#F5F3E8]'
      }
      aria-labelledby="weather-heading"
      data-testid="live-weather-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1">
              Live Field Meteorology &amp; Farming Weather Alerts
            </p>
            <HeadingTag
              id="weather-heading"
              className={`font-display font-bold text-[#26352D] tracking-tight ${
                embedded ? 'text-2xl sm:text-4xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              Live Local Agricultural Weather
            </HeadingTag>
            <p className="mt-1.5 text-sm sm:text-base text-[#26352D]/75 max-w-2xl">
              Real-time temperature, humidity, wind, rainfall, 5-day outlook, and farm-ready spraying alerts for your location.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => detectCurrentLocation(true)}
              data-testid="detect-location-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35]/10 text-[#174D35] border border-[#E5E8DD] text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              <LocateFixed className="w-4 h-4" />
              <span>Detect My Location</span>
            </button>
            <button
              type="button"
              onClick={() => void loadWeather(selectedLoc)}
              disabled={loading}
              data-testid="refresh-weather-btn"
              aria-label="Refresh weather"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] disabled:opacity-70 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Weather</span>
            </button>
          </div>
        </div>

        {/* Manual Location Search & Preset Agricultural Hubs */}
        <div
          className={`rounded-2xl p-4 border space-y-3 ${
            embedded ? 'bg-[#F5F3E8] border-[#E5E8DD]' : 'bg-white border-[#E5E8DD]'
          }`}
        >
          {permissionNotice && (
            <div
              role="status"
              className="flex items-start sm:items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#D9A441]/15 border border-[#D9A441]/40 text-xs sm:text-sm text-[#26352D]"
            >
              <div className="flex items-start sm:items-center gap-2">
                <MapPin className="w-4 h-4 text-[#174D35] shrink-0 mt-0.5 sm:mt-0" />
                <span>{permissionNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setPermissionNotice(null)}
                aria-label="Dismiss location message"
                className="p-1 shrink-0 text-[#26352D]/60 hover:text-[#26352D] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <form onSubmit={handleManualLocationSearch} className="flex items-center gap-2 flex-1 max-w-xl">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#72A85B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => {
                    setLocationQuery(e.target.value);
                    if (locationSearchError) setLocationSearchError(null);
                  }}
                  placeholder="Enter your city, town, or district (e.g. Nashik, Bhopal, Karnal)..."
                  aria-label="Search weather location"
                  data-testid="weather-location-input"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-[#E5E8DD] text-xs sm:text-sm text-[#26352D] placeholder-[#26352D]/45 focus:outline-hidden focus:border-[#174D35]"
                />
              </div>
              <button
                type="submit"
                disabled={searchingLocation}
                data-testid="weather-location-search-btn"
                className="px-4 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                {searchingLocation ? 'Finding...' : 'Select Location'}
              </button>
            </form>

            {/* Quick Agricultural Hubs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {PRESET_AGRO_LOCATIONS.map(loc => {
                const active = selectedLoc.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleSelectManualLocation(loc)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#174D35] text-white border-[#174D35]'
                        : 'bg-white text-[#26352D] border-[#E5E8DD] hover:border-[#72A85B]'
                    }`}
                  >
                    {loc.name}
                  </button>
                );
              })}
            </div>
          </div>

          {locationSearchError && (
            <p className="text-xs font-medium text-amber-800">{locationSearchError}</p>
          )}

          {searchResults.length > 0 && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1"
              data-testid="weather-location-results"
            >
              {searchResults.map(loc => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelectManualLocation(loc)}
                  className="text-left px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#174D35] hover:text-white border border-[#E5E8DD] text-xs transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-bold block">{loc.name}</span>
                    <span className="opacity-75 text-[11px]">{loc.region}</span>
                  </div>
                  <MapPin className="w-3.5 h-3.5 shrink-0 opacity-70" />
                </button>
              ))}
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="bg-white rounded-2xl p-5 border border-[#D9A441] text-sm text-[#26352D] flex flex-wrap items-center justify-between gap-3">
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={() => void loadWeather(selectedLoc)}
              className="px-4 py-2 rounded-xl bg-[#174D35] text-white text-xs font-bold cursor-pointer"
            >
              Retry Live Forecast
            </button>
          </div>
        )}

        {loading && !snapshot && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
            <div className="lg:col-span-5 h-64 rounded-3xl bg-[#174D35]/15" />
            <div className="lg:col-span-7 h-64 rounded-3xl bg-[#E5E8DD]/70" />
          </div>
        )}

        {snapshot && (
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 transition-opacity ${loading ? 'opacity-70' : 'opacity-100'}`}>
            {/* Current Conditions Card */}
            <div className="lg:col-span-5 bg-[#174D35] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
              <div>
                <div className="flex items-start justify-between gap-2 text-xs text-[#F5F3E8]/85">
                  <div className="flex items-center gap-1.5 font-semibold" data-testid="weather-location-name">
                    <MapPin className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                    <span>{snapshot.locationName}</span>
                  </div>
                  <span className="shrink-0 opacity-75">Updated {snapshot.updatedAt}</span>
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="font-display text-5xl sm:text-6xl font-bold" data-testid="weather-temp">
                      {snapshot.temperatureC}°C
                    </div>
                    <p className="mt-1.5 text-base font-semibold text-[#D9A441]" data-testid="weather-condition">
                      {condition?.label}
                    </p>
                  </div>
                  <CloudSun className="w-14 h-14 text-[#D9A441] shrink-0" />
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 pt-5 border-t border-white/15 text-xs">
                <div>
                  <div className="flex items-center gap-1 text-[#F5F3E8]/75">
                    <Droplets className="w-3.5 h-3.5 text-[#72A85B]" />
                    <span>Humidity</span>
                  </div>
                  <div className="mt-1 text-base font-bold" data-testid="weather-humidity">
                    {snapshot.humidityPct}%
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[#F5F3E8]/75">
                    <Wind className="w-3.5 h-3.5 text-[#72A85B]" />
                    <span>Wind Speed</span>
                  </div>
                  <div className="mt-1 text-base font-bold" data-testid="weather-wind">
                    {snapshot.windSpeedKmh} km/h
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[#F5F3E8]/75">
                    <CloudRain className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>Rainfall</span>
                  </div>
                  <div className="mt-1 text-base font-bold" data-testid="weather-rainfall">
                    {snapshot.precipitationMm} mm
                  </div>
                </div>
              </div>
            </div>

            {/* Farming Weather Alerts + 5-Day Forecast */}
            <div className="lg:col-span-7 space-y-5">
              <div
                className={`rounded-3xl p-5 sm:p-6 border ${
                  embedded ? 'bg-[#F5F3E8] border-[#E5E8DD]' : 'bg-white border-[#E5E8DD]'
                }`}
                data-testid="farming-weather-alerts"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base sm:text-lg font-bold text-[#26352D]">
                    Farming Weather Alerts
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      condition?.spraySuitable && snapshot.windSpeedKmh <= 15
                        ? 'bg-[#72A85B]/20 text-[#174D35]'
                        : 'bg-[#D9A441]/25 text-[#26352D]'
                    }`}
                  >
                    {condition?.spraySuitable && snapshot.windSpeedKmh <= 15
                      ? 'Spray Window Open'
                      : 'Caution for Field Spraying'}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {alerts.map((alert) => {
                    const isWarn = alert.severity === 'warning';
                    const isCaution = alert.severity === 'caution';
                    return (
                      <div
                        key={alert.id}
                        className={`rounded-2xl p-3.5 border flex items-start gap-2.5 text-xs sm:text-sm ${
                          isWarn
                            ? 'bg-amber-50/90 border-amber-200 text-[#26352D]'
                            : isCaution
                            ? 'bg-white border-[#D9A441]/50 text-[#26352D]'
                            : 'bg-white border-[#72A85B]/40 text-[#26352D]'
                        }`}
                      >
                        {isWarn || isCaution ? (
                          <AlertTriangle className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                        ) : (
                          <ShieldCheck className="w-4 h-4 text-[#174D35] shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-bold text-[#26352D]">{alert.title}</p>
                          <p className="text-xs text-[#26352D]/80 mt-0.5 leading-relaxed">{alert.message}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                className={`rounded-3xl p-5 sm:p-6 border ${
                  embedded ? 'bg-[#F5F3E8] border-[#E5E8DD]' : 'bg-white border-[#E5E8DD]'
                }`}
                data-testid="weather-5day-forecast"
              >
                <h3 className="text-base font-bold text-[#26352D] mb-4">5-Day Weather Forecast</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {snapshot.daily.map((day) => {
                    const dayCond = describeWeatherCode(day.weatherCode);
                    const dateLabel = new Date(day.date).toLocaleDateString(undefined, {
                      weekday: 'short',
                      day: 'numeric'
                    });
                    return (
                      <div
                        key={day.date}
                        className="rounded-2xl bg-white border border-[#E5E8DD] p-3 text-center"
                      >
                        <div className="text-xs font-bold text-[#26352D]">{dateLabel}</div>
                        <div className="mt-1 text-base sm:text-lg font-bold text-[#174D35]">
                          {day.tempMax}° <span className="text-xs font-normal text-[#26352D]/60">/ {day.tempMin}°</span>
                        </div>
                        <div className="mt-1 text-[11px] font-semibold text-[#26352D]/80 truncate" title={dayCond.label}>
                          {dayCond.label}
                        </div>
                        <div className="mt-1 text-[11px] text-[#26352D]/65">
                          Rain: {day.precipitationMm} mm
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

/* 2. AGRICULTURAL GLOSSARY SECTION */
export const GlossarySection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState<string>('All');
  const disciplines = ['All', 'Agronomy', 'Soil Science', 'Plant Pathology', 'Entomology', 'Botany'];

  const filtered = AGRICULTURAL_GLOSSARY.filter((item: GlossaryTerm) => {
    const matchDisc = discipline === 'All' || item.discipline === discipline;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.definition.toLowerCase().includes(q) ||
      (item.example || '').toLowerCase().includes(q);
    return matchDisc && matchQ;
  });

  return (
    <section className="py-10 sm:py-14 bg-[#F5F3E8]" aria-labelledby="glossary-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1">
            Terminology Reference
          </p>
          <h1 id="glossary-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#26352D]">
            Agricultural Glossary
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#26352D]/75 max-w-2xl">
            Concise field definitions for students and growers across agronomy, soil chemistry, botany, and crop protection.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-white p-3.5 rounded-2xl border border-[#E5E8DD]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#72A85B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search agricultural terms (e.g. AWD, Hilum, CEC, Caryopsis)..."
              aria-label="Search glossary"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] text-sm text-[#26352D] focus:outline-hidden focus:border-[#174D35]"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {disciplines.map(d => (
              <button
                key={d}
                type="button"
                onClick={() => setDiscipline(d)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  discipline === d
                    ? 'bg-[#174D35] text-white'
                    : 'bg-[#F5F3E8] text-[#26352D] hover:bg-[#174D35]/10'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filtered.map(item => (
            <article key={item.id} className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E8DD] flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#72A85B]">
                  {item.discipline}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#26352D]">{item.term}</h2>
                <p className="mt-2 text-sm text-[#26352D]/80 leading-relaxed">{item.definition}</p>
              </div>
              {item.example && (
                <p className="mt-4 pt-3 border-t border-[#E5E8DD] text-xs text-[#26352D]/70">
                  <strong className="text-[#174D35]">Field Example:</strong> {item.example}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* 3. LATEST ARTICLES SECTION */
interface ArticlesSectionProps {
  crops: Crop[];
  onSelectCrop: (crop: Crop) => void;
  onOpenTips: () => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  crops,
  onSelectCrop,
  onOpenTips
}) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string>(LATEST_AGRO_ARTICLES[0].id);
  const activeArticle =
    LATEST_AGRO_ARTICLES.find(a => a.id === selectedArticleId) || LATEST_AGRO_ARTICLES[0];
  const relatedCrop = activeArticle.relatedCropId
    ? crops.find(c => c.id === activeArticle.relatedCropId) || null
    : null;

  return (
    <section className="py-10 sm:py-14 bg-[#F5F3E8]" aria-labelledby="articles-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1">
              Research Briefs & Field Insights
            </p>
            <h1 id="articles-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#26352D]">
              Latest Agricultural Articles
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenTips}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174D35] hover:underline cursor-pointer self-start sm:self-auto"
          >
            <span>Open Full Farming Guides</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            {LATEST_AGRO_ARTICLES.map(article => {
              const active = article.id === activeArticle.id;
              return (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => setSelectedArticleId(article.id)}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#174D35] text-white border-[#174D35] shadow-sm'
                      : 'bg-white text-[#26352D] border-[#E5E8DD] hover:border-[#72A85B]'
                  }`}
                >
                  <p className={`text-[11px] font-bold uppercase tracking-wider ${active ? 'text-[#D9A441]' : 'text-[#72A85B]'}`}>
                    {article.category} · {article.readTime}
                  </p>
                  <h2 className="mt-1 text-base font-bold leading-snug">{article.title}</h2>
                  <p className={`mt-1.5 text-xs line-clamp-2 ${active ? 'text-[#F5F3E8]/80' : 'text-[#26352D]/70'}`}>
                    {article.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <article className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E8DD] space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#72A85B]">
              <span>{activeArticle.category}</span>
              <span>·</span>
              <span>{activeArticle.readTime}</span>
              <span>·</span>
              <span>For {activeArticle.audience}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#26352D]">
              {activeArticle.title}
            </h2>
            <p className="text-base font-medium text-[#26352D]/85 leading-relaxed">
              {activeArticle.summary}
            </p>
            <div className="pt-4 border-t border-[#E5E8DD] text-sm sm:text-base text-[#26352D]/85 leading-relaxed">
              {activeArticle.body}
            </div>
            {relatedCrop && (
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onSelectCrop(relatedCrop)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  <span>Inspect {relatedCrop.commonName} Crop Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};

/* 4. FARMER CORNER SECTION (Dynamic Season Filter: Kharif / Rabi / Zaid + Search Within Season) */
interface CornerProps {
  crops: Crop[];
  bookmarkedIds: string[];
  onSelectCrop: (crop: Crop) => void;
  onNavigate: (section: SectionType) => void;
}

export const FarmerCornerSection: React.FC<CornerProps> = ({
  crops,
  onSelectCrop,
  onNavigate
}) => {
  const [selectedSeason, setSelectedSeason] = useState<CropSeasonFilter>('Kharif');
  const [seasonSearchQuery, setSeasonSearchQuery] = useState('');

  const seasonCounts = useMemo(() => {
    const counts: Record<CropSeasonFilter, number> = {
      'All Seasons': crops.length,
      Kharif: 0,
      Rabi: 0,
      Zaid: 0
    };
    for (const crop of crops) {
      for (const s of extractCropSeasons(crop)) {
        counts[s] += 1;
      }
    }
    return counts;
  }, [crops]);

  const filteredSeasonalCrops = useMemo(
    () => filterCropsBySeason(crops, selectedSeason, seasonSearchQuery),
    [crops, selectedSeason, seasonSearchQuery]
  );

  const activeChecklist =
    SEASONAL_CALENDARS.find(entry =>
      selectedSeason === 'All Seasons' ? true : entry.season.startsWith(selectedSeason)
    ) || SEASONAL_CALENDARS[0];

  return (
    <section className="py-10 sm:py-14 bg-[#F5F3E8]" aria-labelledby="farmer-corner-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1">
              Practical Field Operations
            </p>
            <h1 id="farmer-corner-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#26352D]">
              Farmer Corner
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[#26352D]/75 max-w-2xl">
              Filter all crops by Kharif, Rabi, or Zaid cropping seasons with practical soil, water, and duration specs.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <LayoutDashboard className="w-4 h-4 text-[#D9A441]" />
              <span>Role Dashboard</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('smart-farming')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#174D35] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <NotebookPen className="w-4 h-4 text-[#174D35]" />
              <span>Smart Farming Hub</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('soil-health')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <FlaskConical className="w-4 h-4 text-[#174D35]" />
              <span>Soil Health Hub</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('marketplace')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Store className="w-4 h-4 text-[#174D35]" />
              <span>Agri Marketplace</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('weather')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <CloudSun className="w-4 h-4 text-[#D9A441]" />
              <span>Check Spray Weather</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pests')}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Bug className="w-4 h-4 text-[#174D35]" />
              <span>Pest &amp; Disease Guide</span>
            </button>
          </div>
        </div>

        {/* Clearly Visible Farmer Calculator Hub Card */}
        <div
          onClick={() => onNavigate('calculators')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('calculators');
            }
          }}
          data-testid="farmer-corner-calculator-card"
          className="group bg-white rounded-3xl p-5 sm:p-6 border border-[#E5E8DD] hover:border-[#72A85B] shadow-2xs hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#174D35] text-[#D9A441] flex items-center justify-center shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#72A85B]">
                  4 Categories · 19 Verified Field Calculators
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#26352D] group-hover:text-[#174D35] transition-colors">
                  Farmer Calculator Hub
                </h2>
                <p className="text-xs sm:text-sm text-[#26352D]/75 max-w-2xl leading-relaxed">
                  Calculate seed rates, NPK fertilizer quantities, spray tank mixtures, and irrigation water &amp; pump runtime with unit conversions and step-by-step formulas.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate('calculators');
                }}
                className="px-5 py-3 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Farmer Calculator Hub</span>
                <ArrowRight className="w-4 h-4 text-[#D9A441] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E5E8DD] grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs font-bold text-[#26352D]">
            <div className="bg-[#F5F3E8]/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <Sprout className="w-4 h-4 text-[#174D35] shrink-0" />
              <span>Seeds &amp; Sowing (5)</span>
            </div>
            <div className="bg-[#F5F3E8]/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-[#174D35] shrink-0" />
              <span>Fertilizers &amp; Nutrients (5)</span>
            </div>
            <div className="bg-[#F5F3E8]/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#174D35] shrink-0" />
              <span>Crop Protection (4)</span>
            </div>
            <div className="bg-[#F5F3E8]/80 rounded-xl px-3 py-2 flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#174D35] shrink-0" />
              <span>Irrigation &amp; Water (5)</span>
            </div>
          </div>
        </div>

        {/* Season Filter Bar + Search Within Season */}
        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E5E8DD] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2" role="group" aria-label="Filter crops by season">
            {SEASON_FILTERS.map(season => {
              const active = selectedSeason === season;
              return (
                <button
                  key={season}
                  type="button"
                  onClick={() => setSelectedSeason(season)}
                  aria-pressed={active}
                  data-testid={`season-filter-${season.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#174D35] text-white border-[#174D35]'
                      : 'bg-[#F5F3E8] text-[#26352D] border-[#E5E8DD] hover:border-[#72A85B]'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{season}</span>
                  <span className={`text-[11px] px-1.5 py-0.5 rounded-md ${active ? 'bg-white/20 text-white' : 'bg-white text-[#174D35]'}`}>
                    {seasonCounts[season]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex-1 lg:max-w-sm">
            <Search className="w-4 h-4 text-[#72A85B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={seasonSearchQuery}
              onChange={(e) => setSeasonSearchQuery(e.target.value)}
              placeholder={`Search within ${selectedSeason}...`}
              aria-label="Search crops within selected season"
              data-testid="farmer-season-search"
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#F5F3E8]/75 border border-[#E5E8DD] text-xs sm:text-sm text-[#26352D] placeholder-[#26352D]/45 focus:outline-hidden focus:border-[#174D35] focus:bg-white"
            />
            {seasonSearchQuery && (
              <button
                type="button"
                onClick={() => setSeasonSearchQuery('')}
                aria-label="Clear season search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#26352D]/50 hover:text-[#26352D] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Dynamic Seasonal Crop Results */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-[#26352D]" data-testid="farmer-season-heading">
                {selectedSeason} Crops ({filteredSeasonalCrops.length})
              </h2>
              <span className="text-xs font-medium text-[#26352D]/65">
                {activeChecklist.window}
              </span>
            </div>

            {filteredSeasonalCrops.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-[#E5E8DD]">
                <Tractor className="w-10 h-10 text-[#72A85B] mx-auto mb-2 opacity-75" />
                <p className="font-bold text-[#26352D]">No crops matched in {selectedSeason}</p>
                <p className="text-xs sm:text-sm text-[#26352D]/70 mt-1">
                  Try clearing your search query or switch to another cropping season.
                </p>
                {seasonSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setSeasonSearchQuery('')}
                    className="mt-3 px-4 py-2 rounded-xl bg-[#174D35] text-white text-xs font-bold cursor-pointer"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-testid="farmer-seasonal-crops-grid">
                {filteredSeasonalCrops.map(crop => {
                  const seasons = extractCropSeasons(crop);
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => onSelectCrop(crop)}
                      className="group text-left bg-white rounded-2xl border border-[#E5E8DD] hover:border-[#72A85B] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col cursor-pointer"
                    >
                      <div className="aspect-[16/10] w-full bg-[#F5F3E8] overflow-hidden relative">
                        <img
                          src={crop.imageUrl || FALLBACK_CROP_IMG}
                          alt={crop.commonName}
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = FALLBACK_CROP_IMG;
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                          {seasons.map(s => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded-lg bg-[#174D35]/90 text-white text-[11px] font-bold"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#72A85B]">
                            {crop.cropCategory}
                          </p>
                          <h3 className="font-bold text-base text-[#26352D] group-hover:text-[#174D35] mt-0.5">
                            {crop.commonName}
                          </h3>
                          <p className="text-xs italic font-serif text-[#26352D]/65">
                            {crop.scientificName}
                          </p>
                          <dl className="mt-2.5 space-y-1 text-xs text-[#26352D]/80">
                            {crop.season && (
                              <div className="line-clamp-1">
                                <span className="font-semibold text-[#26352D]">Window:</span> {crop.season}
                              </div>
                            )}
                            {crop.waterRequirement && (
                              <div className="line-clamp-1">
                                <span className="font-semibold text-[#26352D]">Water:</span> {crop.waterRequirement}
                              </div>
                            )}
                            {crop.growthDuration && (
                              <div className="line-clamp-1">
                                <span className="font-semibold text-[#26352D]">Duration:</span> {crop.growthDuration}
                              </div>
                            )}
                          </dl>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#174D35] pt-1">
                          <span>Open Crop Guide</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Field Readiness Checklist Sidebar */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-5 lg:sticky lg:top-24">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#72A85B]">
                {activeChecklist.season}
              </p>
              <h2 className="text-xl font-bold text-[#26352D] mt-0.5">Field Readiness Checklist</h2>
              <p className="text-xs text-[#26352D]/65 mt-1">
                Water demand: {activeChecklist.rainfallNeed}
              </p>
            </div>
            <ul className="space-y-3">
              {activeChecklist.fieldChecklist.map((task, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#26352D]/85">
                  <CheckCircle2 className="w-4 h-4 text-[#72A85B] shrink-0 mt-0.5" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onNavigate('tips')}
              className="w-full py-3 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Read All Soil &amp; Irrigation Guides
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* 5. STUDENT CORNER SECTION (Agricultural Reference Database with Single Botanical Family Filter) */
export const StudentCornerSection: React.FC<CornerProps> = ({
  crops,
  bookmarkedIds,
  onSelectCrop,
  onNavigate
}) => (
  <StudentCornerTable
    crops={crops}
    bookmarkedIds={bookmarkedIds}
    onSelectCrop={onSelectCrop}
    onNavigate={onNavigate}
  />
);

/* 6. KNOWLEDGE HUB SECTION (Connects header "Knowledge" nav to Pest & Disease, Farming Guide, Glossary, Articles) */
interface KnowledgeHubProps {
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
  crops: Crop[];
  isOwner: boolean;
  onAddPest: () => void;
  onEditPest: (p: Pest) => void;
  onDeletePest: (p: Pest) => void;
  onAddDisease: () => void;
  onEditDisease: (d: Disease) => void;
  onDeleteDisease: (d: Disease) => void;
  onAddTip: () => void;
  onEditTip: (t: FarmingTip) => void;
  onDeleteTip: (t: FarmingTip) => void;
  onSelectCrop: (c: Crop) => void;
}

export const KnowledgeHubSection: React.FC<KnowledgeHubProps> = ({
  pests,
  diseases,
  tips,
  crops,
  isOwner,
  onAddPest,
  onEditPest,
  onDeletePest,
  onAddDisease,
  onEditDisease,
  onDeleteDisease,
  onAddTip,
  onEditTip,
  onDeleteTip,
  onSelectCrop
}) => {
  const [tab, setTab] = useState<'pests-diseases' | 'farming-guide' | 'glossary' | 'articles'>('pests-diseases');

  return (
    <div className="bg-[#F5F3E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E8DD] pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1">
              Agricultural Knowledge Center
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#26352D]">
              Knowledge Hub
            </h1>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {[
              { id: 'pests-diseases' as const, label: 'Pest & Disease', icon: Bug },
              { id: 'farming-guide' as const, label: 'Farming Guide', icon: Lightbulb },
              { id: 'glossary' as const, label: 'Glossary', icon: BookOpenText },
              { id: 'articles' as const, label: 'Latest Articles', icon: Newspaper }
            ].map(item => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#174D35] text-white'
                      : 'bg-white text-[#26352D] border border-[#E5E8DD] hover:border-[#72A85B]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {tab === 'pests-diseases' && (
        <PestDiseaseSection
          pests={pests}
          diseases={diseases}
          isOwner={isOwner}
          onAddPest={onAddPest}
          onEditPest={onEditPest}
          onDeletePest={onDeletePest}
          onAddDisease={onAddDisease}
          onEditDisease={onEditDisease}
          onDeleteDisease={onDeleteDisease}
        />
      )}
      {tab === 'farming-guide' && (
        <FarmingTipsSection
          tips={tips}
          isOwner={isOwner}
          onAddTip={onAddTip}
          onEditTip={onEditTip}
          onDeleteTip={onDeleteTip}
        />
      )}
      {tab === 'glossary' && <GlossarySection />}
      {tab === 'articles' && (
        <ArticlesSection
          crops={crops}
          onSelectCrop={onSelectCrop}
          onOpenTips={() => setTab('farming-guide')}
        />
      )}
    </div>
  );
};
