import { useWeather } from "@/hooks/use-weather";
import { Cloud, Sun, CloudRain, CloudLightning, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function WeatherWidget() {
  const { data: weather, isLoading } = useWeather();

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "Clear": return <Sun className="h-6 w-6 text-yellow-500" />;
      case "Rainy": return <CloudRain className="h-6 w-6 text-blue-400" />;
      case "Stormy": return <CloudLightning className="h-6 w-6 text-purple-500" />;
      default: return <Cloud className="h-6 w-6 text-gray-400" />;
    }
  };

  if (isLoading) return <div className="h-24 w-full animate-pulse bg-muted rounded-xl" />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {weather?.map((city, idx) => (
        <motion.div
          key={city.city}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-white/80 backdrop-blur-sm border border-white/20 p-4 rounded-xl shadow-sm flex items-center justify-between"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{city.city}</p>
            <p className="text-2xl font-bold mt-1 text-foreground">{city.temperature}°C</p>
            <p className="text-xs text-muted-foreground">{city.condition}</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-full">
            {getWeatherIcon(city.condition)}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
