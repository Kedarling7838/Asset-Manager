import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

interface DestinationFilters {
  region?: string;
  vibe?: string;
}

export function useDestinations(filters?: DestinationFilters) {
  const queryKey = [api.destinations.list.path, filters?.region, filters?.vibe];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      const url = new URL(api.destinations.list.path, window.location.origin);
      if (filters?.region) url.searchParams.append("region", filters.region);
      if (filters?.vibe) url.searchParams.append("vibe", filters.vibe);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch destinations");
      
      return api.destinations.list.responses[200].parse(await res.json());
    },
  });
}

export function useDestination(id: number) {
  return useQuery({
    queryKey: [api.destinations.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.destinations.get.path, { id });
      const res = await fetch(url);
      
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch destination");
      
      return api.destinations.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}
