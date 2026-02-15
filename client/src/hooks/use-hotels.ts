import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useHotels(destinationId?: number) {
  return useQuery({
    queryKey: [api.hotels.list.path, destinationId],
    queryFn: async () => {
      const url = new URL(api.hotels.list.path, window.location.origin);
      if (destinationId) url.searchParams.append("destinationId", destinationId.toString());
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch hotels");
      
      return api.hotels.list.responses[200].parse(await res.json());
    },
    enabled: !!destinationId,
  });
}
