'use client';

import { useMemo, useState, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, DirectionsRenderer, DirectionsService } from '@react-google-maps/api';
import { Activity, useItineraryStore } from '@/store/useItineraryStore';
import { motion } from 'framer-motion';
import { Map } from 'lucide-react';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '1rem',
};

// Default center (will be overridden by bounding box)
const defaultCenter = {
  lat: 48.8566,
  lng: 2.3522
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
    {
      featureType: 'administrative.locality',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'poi',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry',
      stylers: [{ color: '#263c3f' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#6b9a76' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [{ color: '#38414e' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#212a37' }],
    },
    {
      featureType: 'road',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#9ca5b3' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry',
      stylers: [{ color: '#746855' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#1f2835' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#f3d19c' }],
    },
    {
      featureType: 'transit',
      elementType: 'geometry',
      stylers: [{ color: '#2f3948' }],
    },
    {
      featureType: 'transit.station',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#17263c' }],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#515c6d' }],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.stroke',
      stylers: [{ color: '#17263c' }],
    },
  ],
};

interface MapPreviewProps {
  activities: Activity[];
}

export default function MapPreview({ activities }: MapPreviewProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  });

  const { destination: cityContext } = useItineraryStore();
  const [directionsResponse, setDirectionsResponse] = useState<google.maps.DirectionsResult | null>(null);
  const [routingError, setRoutingError] = useState<boolean>(false);

  // Filter out activities that might not have a location (failsafe)
  const validActivities = useMemo(() => activities.filter(a => a.location), [activities]);

  useEffect(() => {
    if (!isLoaded || validActivities.length < 2) return;

    // Reset directions state
    setDirectionsResponse(null);

    const enrich = (loc: string) => `${loc}, ${cityContext}`;

    const origin = enrich(validActivities[0].location);
    const destination = enrich(validActivities[validActivities.length - 1].location);
    const waypoints = validActivities.slice(1, -1).map(activity => ({
      location: enrich(activity.location),
      stopover: true,
    }));

    const directionsService = new google.maps.DirectionsService();

    const fetchRoute = (opts: google.maps.DirectionsRequest, fallbackOpts?: google.maps.DirectionsRequest) => {
      directionsService.route(opts, (result, status) => {
        if (status === google.maps.DirectionsStatus.OK && result) {
          setDirectionsResponse(result);
          setRoutingError(false);
        } else if (fallbackOpts) {
          console.warn(`Full route failed (${status}). Trying fallback without waypoints...`);
          fetchRoute(fallbackOpts);
        } else {
          console.error('Directions request definitively failed:', status);
          setRoutingError(true);
        }
      });
    };

    fetchRoute(
      { origin, destination, waypoints, travelMode: google.maps.TravelMode.DRIVING },
      { origin, destination, travelMode: google.maps.TravelMode.DRIVING } // Fallback without strict waypoints
    );

  }, [isLoaded, validActivities, cityContext]);

  if (loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl text-red-400 p-4 text-center">
        Failed to load map. Check API key.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
            <Map className="w-6 h-6 text-zinc-500" />
        </motion.div>
      </div>
    );
  }

  // If there's only 1 valid activity, center on it directly without a route
  // For simplicity here relative to requirements, we attempt routing if >= 2 points
  if (validActivities.length < 2) {
     return (
        <div className="w-full h-full flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl p-4 text-center text-zinc-400">
           Not enough locations for a route preview.
        </div>
     );
  }

  return (
    <div className="w-full h-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl relative">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={defaultCenter}
        zoom={12}
        options={mapOptions}
      >
        {directionsResponse && (
          <DirectionsRenderer
            options={{
              directions: directionsResponse,
              polylineOptions: {
                strokeColor: '#10b981', // Emerald 500
                strokeWeight: 4,
                strokeOpacity: 0.8,
              },
            }}
          />
        )}
      </GoogleMap>

      {!directionsResponse && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#242f3e]/90 backdrop-blur-sm z-10">
          <p className="text-zinc-300 font-medium px-4 text-center">
             {routingError ? "Route preview unavailable for these locations." : "Calculating route..."}
          </p>
        </div>
      )}
    </div>
  );
}
