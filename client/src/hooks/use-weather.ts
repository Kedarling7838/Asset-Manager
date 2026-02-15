import { useQuery } from "@tanstack/react-query";

interface WeatherData {
  temperature: number;
  condition: string;
  city: string;
}

// Coordinates for key Karnataka cities
const CITIES = [
  { name: "Bengaluru", lat: 12.97, lon: 77.59 },
  { name: "Mangaluru", lat: 12.91, lon: 74.85 },
  { name: "Shivamogga", lat: 13.92, lon: 75.56 },
];

export function useWeather() {
  return useQuery({
    queryKey: ["weather-karnataka"],
    queryFn: async (): Promise<WeatherData[]> => {
      const promises = CITIES.map(async (city) => {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,weather_code`
        );
        const data = await res.json();
        
        // Map WMO weather codes to simple strings
        const code = data.current.weather_code;
        let condition = "Clear";
        if (code > 0 && code <= 3) condition = "Partly Cloudy";
        if (code > 3 && code <= 48) condition = "Foggy";
        if (code > 48 && code <= 67) condition = "Rainy";
        if (code > 67) condition = "Stormy";

        return {
          city: city.name,
          temperature: Math.round(data.current.temperature_2m),
          condition,
        };
      });

      return Promise.all(promises);
    },
    // Cache for 30 minutes
    staleTime: 1000 * 60 * 30,
  });
}
