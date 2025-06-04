import { useEffect } from "react";
import { Location } from "@/data/itinerary";

interface MapComponentProps {
  locations: Location[];
  mapId: string;
}

export default function MapComponent({ locations, mapId }: MapComponentProps) {
  useEffect(() => {
    // Ensure Leaflet is loaded
    if (typeof window !== 'undefined' && window.L) {
      const center = locations[0] || { lat: 50.0647, lng: 19.9450 };
      
      // Initialize map
      const map = window.L.map(mapId).setView([center.lat, center.lng], 13);
      
      // Add tile layer
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);

      // Add markers for each location
      locations.forEach(location => {
        window.L.marker([location.lat, location.lng])
          .addTo(map)
          .bindPopup(location.name);
      });

      // Cleanup function
      return () => {
        map.remove();
      };
    }
  }, [locations, mapId]);

  return <div className="map-container" id={mapId}></div>;
}
