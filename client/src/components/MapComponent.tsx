import { Location } from "@/data/itinerary";
import { ExternalLink } from "lucide-react";

interface MapComponentProps {
  locations: Location[];
  mapId: string;
}

export default function MapComponent({ locations, mapId }: MapComponentProps) {
  if (!locations.length) return null;

  // Create a Google Maps URL with all locations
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

  const center = locations[0];
  const googleMapsEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=${center.lat},${center.lng}&zoom=14`;

  return (
    <div className="map-container relative">
      <iframe
        src={googleMapsEmbedUrl}
        width="100%"
        height="200"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="rounded-lg"
      ></iframe>
      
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
