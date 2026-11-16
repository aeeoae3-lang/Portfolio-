export interface AgroWeatherLocation {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  source?: 'gps' | 'search' | 'preset';
}

export interface DailyForecastPoint {
  date: string;
  tempMax: number;
  tempMin: number;
  precipitationMm: number;
  windMaxKmh: number;
  weatherCode: number;
}

export interface AgroWeatherSnapshot {
  locationName: string;
  temperatureC: number;
  humidityPct: number;
  windSpeedKmh: number;
  precipitationMm: number;
  weatherCode: number;
  isLive: boolean;
  updatedAt: string;
  daily: DailyForecastPoint[];
}

export interface FarmingWeatherAlert {
  id: string;
  severity: 'warning' | 'caution' | 'favorable';
  title: string;
  message: string;
}

export const PRESET_AGRO_LOCATIONS: AgroWeatherLocation[] = [
  { id: 'indore', name: 'Indore', region: 'Madhya Pradesh (Soybean Belt)', latitude: 22.7196, longitude: 75.8577, source: 'preset' },
  { id: 'pune', name: 'Pune', region: 'Maharashtra (Sugarcane & Pulses)', latitude: 18.5204, longitude: 73.8567, source: 'preset' },
  { id: 'nagpur', name: 'Nagpur', region: 'Vidarbha (Cotton & Oranges)', latitude: 21.1458, longitude: 79.0882, source: 'preset' },
  { id: 'ludhiana', name: 'Ludhiana', region: 'Punjab (Wheat & Rice Belt)', latitude: 30.901, longitude: 75.8573, source: 'preset' },
  { id: 'karnal', name: 'Karnal', region: 'Haryana (Cereal Research Hub)', latitude: 29.6857, longitude: 76.9905, source: 'preset' },
  { id: 'coimbatore', name: 'Coimbatore', region: 'Tamil Nadu (Millets & Spices)', latitude: 11.0168, longitude: 76.9558, source: 'preset' }
];

export function describeWeatherCode(code: number): { label: string; spraySuitable: boolean } {
  if (code === 0) return { label: 'Sunny / Clear Sky', spraySuitable: true };
  if (code <= 3) return { label: 'Partly Cloudy', spraySuitable: true };
  if (code === 45 || code === 48) return { label: 'Morning Fog / Dew', spraySuitable: false };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: 'Rainy / Showers', spraySuitable: false };
  }
  if (code >= 95) return { label: 'Thunderstorm Alert', spraySuitable: false };
  return { label: 'Cloudy / Overcast', spraySuitable: true };
}

export function buildFarmingWeatherAlerts(snapshot: AgroWeatherSnapshot): FarmingWeatherAlert[] {
  const alerts: FarmingWeatherAlert[] = [];
  const condition = describeWeatherCode(snapshot.weatherCode);
  const upcomingRainTotal = snapshot.daily.reduce((sum, d) => sum + (d.precipitationMm || 0), 0);
  const maxForecastTemp = snapshot.daily.reduce((max, d) => Math.max(max, d.tempMax), snapshot.temperatureC);
  const minForecastTemp = snapshot.daily.reduce((min, d) => Math.min(min, d.tempMin), snapshot.temperatureC);

  if (!condition.spraySuitable || snapshot.precipitationMm >= 1) {
    alerts.push({
      id: 'alert-spray-rain',
      severity: 'warning',
      title: 'Hold Foliar Spraying & Fertilizer Top-Dressing',
      message: 'Active rain or wet canopy foliage reduces chemical absorption and increases nutrient runoff. Wait until leaves dry.'
    });
  } else if (snapshot.windSpeedKmh > 15) {
    alerts.push({
      id: 'alert-spray-wind',
      severity: 'caution',
      title: 'High Wind Drift Caution',
      message: `Wind speed is ${snapshot.windSpeedKmh} km/h. Schedule spraying at dawn or dusk when wind drops below 12 km/h.`
    });
  } else {
    alerts.push({
      id: 'alert-spray-open',
      severity: 'favorable',
      title: 'Favorable Spraying & Field Scouting Window',
      message: 'Calm winds and dry leaf canopy conditions are suitable for bio-pesticides, micronutrient sprays, and pheromone checks.'
    });
  }

  if (snapshot.precipitationMm >= 8 || upcomingRainTotal >= 35) {
    alerts.push({
      id: 'alert-drainage',
      severity: 'warning',
      title: 'Field Drainage & Waterlogging Advisory',
      message: `Significant 5-day rainfall forecast (${upcomingRainTotal.toFixed(1)} mm). Clear bund drainage channels around Pulses, Soybean, Onion, and Ginger.`
    });
  }

  if (snapshot.temperatureC >= 35 || maxForecastTemp >= 38) {
    alerts.push({
      id: 'alert-heat-irrigation',
      severity: 'caution',
      title: 'Heat Stress & Evapotranspiration Alert',
      message: `Peak temperatures up to ${maxForecastTemp}°C increase crop water demand. Irrigate during early morning or evening and apply organic mulch.`
    });
  } else if (minForecastTemp <= 6) {
    alerts.push({
      id: 'alert-cold-frost',
      severity: 'warning',
      title: 'Cold / Frost Protection Advisory',
      message: `Night temperatures dropping near ${minForecastTemp}°C may affect flowering Mustard, Cumin, Potato, and young nursery seedlings.`
    });
  }

  if (snapshot.humidityPct >= 78) {
    alerts.push({
      id: 'alert-fungal-humidity',
      severity: 'caution',
      title: 'High Humidity Fungal Disease Watch',
      message: `Relative humidity at ${snapshot.humidityPct}% elevates risk of leaf blight, downy mildew, and rust spores. Inspect lower crop canopy.`
    });
  }

  return alerts;
}

export function buildFieldSprayAdvisory(snapshot: AgroWeatherSnapshot): string[] {
  return buildFarmingWeatherAlerts(snapshot).map(a => `${a.title}: ${a.message}`);
}

/**
 * Searches real global/regional agricultural locations via Open-Meteo Geocoding API (no API key required).
 */
export async function searchAgroLocations(query: string): Promise<AgroWeatherLocation[]> {
  const clean = query.trim();
  if (clean.length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(clean)}&count=6&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Location lookup failed (HTTP ${res.status})`);
  }
  const json = await res.json();
  const results = Array.isArray(json?.results) ? json.results : [];
  return results.map((r: any) => ({
    id: `geo-${r.id ?? `${r.latitude}-${r.longitude}`}`,
    name: String(r.name || clean),
    region: [r.admin1, r.country].filter(Boolean).join(', ') || 'Selected Location',
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
    source: 'search' as const
  }));
}

/**
 * Resolves a human-readable city/district name from browser GPS coordinates.
 */
export async function reverseGeocodeCoordinates(
  latitude: number,
  longitude: number
): Promise<{ name: string; region: string }> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
      latitude
    )}&lon=${encodeURIComponent(longitude)}&zoom=10`;
    const res = await fetch(url, {
      headers: { Accept: 'application/json' }
    });
    if (res.ok) {
      const data = await res.json();
      const addr = data?.address || {};
      const place =
        addr.city ||
        addr.town ||
        addr.village ||
        addr.county ||
        addr.state_district ||
        addr.state;
      const regionParts = [addr.state, addr.country].filter(Boolean);
      if (place) {
        return {
          name: String(place),
          region: regionParts.join(', ') || 'Detected Current Location'
        };
      }
    }
  } catch {
    // Fall back gracefully to formatted coordinates when reverse geocode network is blocked
  }
  return {
    name: 'Current Location',
    region: `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`
  };
}

export async function fetchAgroWeather(
  location: AgroWeatherLocation
): Promise<AgroWeatherSnapshot> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max` +
    `&timezone=auto&forecast_days=5`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather service HTTP ${response.status}`);
  }
  const data = await response.json();

  const dailyDates: string[] = data?.daily?.time || [];
  const daily: DailyForecastPoint[] = dailyDates.map((date, idx) => ({
    date,
    tempMax: Math.round(data.daily.temperature_2m_max?.[idx] ?? 28),
    tempMin: Math.round(data.daily.temperature_2m_min?.[idx] ?? 18),
    precipitationMm: Number((data.daily.precipitation_sum?.[idx] ?? 0).toFixed(1)),
    windMaxKmh: Math.round(data.daily.wind_speed_10m_max?.[idx] ?? 8),
    weatherCode: data.daily.weather_code?.[idx] ?? 1
  }));

  return {
    locationName: location.region ? `${location.name} — ${location.region}` : location.name,
    temperatureC: Math.round(data?.current?.temperature_2m ?? 27),
    humidityPct: Math.round(data?.current?.relative_humidity_2m ?? 60),
    windSpeedKmh: Math.round(data?.current?.wind_speed_10m ?? 9),
    precipitationMm: Number((data?.current?.precipitation ?? 0).toFixed(1)),
    weatherCode: data?.current?.weather_code ?? 1,
    isLive: true,
    updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    daily
  };
}
