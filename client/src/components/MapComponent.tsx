import { useEffect } from "react";
import { Location } from "@/data/itinerary";
import { ExternalLink } from "lucide-react";

interface MapComponentProps {
  locations: Location[];
  mapId: string;
}

export default function MapComponent({ locations, mapId }: MapComponentProps) {
  useEffect(() => {
    // Ensure Leaflet is loaded
    if (typeof window !== 'undefined' && window.L && locations.length > 0) {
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

  if (!locations.length) return null;

  // Create a Google Maps URL with all locations for the external link
  const createGoogleMapsUrl = () => {
    if (locations.length === 1) {
      const location = locations[0];
      return `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;
    }
    
    // For multiple locations, create a directions URL
    const origin = locations[0];
    const destination = locations[locations.length - 1];
    const waypoints = locations.slice(1, -1).map(loc => `${loc.lat},${loc.lng}`).join('|');
    
    let url = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}`;
    if (waypoints) {
      url += `&waypoints=${waypoints}`;
    }
    return url;
  };

  return (
    <div className="map-container relative">
      <div id={mapId} className="w-full h-48 rounded-lg"></div>
      
      {/* Open in Google Maps button */}
      <a
        href={createGoogleMapsUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-2 right-2 bg-white hover:bg-gray-50 text-gray-700 px-3 py-1 rounded-md shadow-md text-sm font-medium flex items-center gap-1 transition-colors"
      >
        <ExternalLink className="w-3 h-3" />
        Open in Maps
      </a>
    </div>
  );
}
