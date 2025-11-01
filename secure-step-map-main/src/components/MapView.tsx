import { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker, DirectionsRenderer } from '@react-google-maps/api';
import { MapPin, Navigation } from 'lucide-react';

const GOOGLE_MAPS_API_KEY = 'AIzaSyD8hb0bgwrOmXuOD49Z_otaF69sBt31LJI';

interface MapViewProps {
  destination: string | null;
  onRouteCalculated?: (distance: number, duration: number) => void;
}

interface NearbyPlace {
  id: string;
  name: string;
  position: google.maps.LatLngLiteral;
  type: 'police' | 'hospital' | 'restaurant';
}

const MapView = ({ destination, onRouteCalculated }: MapViewProps) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [currentLocation, setCurrentLocation] = useState<google.maps.LatLngLiteral | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlace[]>([]);

  const mapContainerStyle = {
    width: '100%',
    height: '100%',
  };

  const defaultCenter = {
    lat: 28.6139,
    lng: 77.2090,
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setCurrentLocation(location);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (destination && currentLocation && map) {
      const directionsService = new google.maps.DirectionsService();
      
      directionsService.route(
        {
          origin: currentLocation,
          destination: destination,
          travelMode: google.maps.TravelMode.WALKING,
        },
        (result, status) => {
          if (status === google.maps.DirectionsStatus.OK && result) {
            setDirections(result);
            
            if (onRouteCalculated && result.routes[0]?.legs[0]) {
              const leg = result.routes[0].legs[0];
              onRouteCalculated(
                leg.distance?.value || 0,
                leg.duration?.value || 0
              );
            }

            // Search for nearby safe places
            searchNearbyPlaces(currentLocation);
          }
        }
      );
    }
  }, [destination, currentLocation, map]);

  const searchNearbyPlaces = (location: google.maps.LatLngLiteral) => {
    if (!map) return;

    const service = new google.maps.places.PlacesService(map);
    const places: NearbyPlace[] = [];

    // Search for police stations
    service.nearbySearch(
      {
        location: location,
        radius: 2000,
        type: 'police',
      },
      (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          results.slice(0, 3).forEach((place, index) => {
            if (place.geometry?.location) {
              places.push({
                id: `police-${index}`,
                name: place.name || 'Police Station',
                position: {
                  lat: place.geometry.location.lat(),
                  lng: place.geometry.location.lng(),
                },
                type: 'police',
              });
            }
          });
          setNearbyPlaces([...places]);
        }
      }
    );

    // Search for hospitals
    service.nearbySearch(
      {
        location: location,
        radius: 2000,
        type: 'hospital',
      },
      (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          results.slice(0, 2).forEach((place, index) => {
            if (place.geometry?.location) {
              places.push({
                id: `hospital-${index}`,
                name: place.name || 'Hospital',
                position: {
                  lat: place.geometry.location.lat(),
                  lng: place.geometry.location.lng(),
                },
                type: 'hospital',
              });
            }
          });
          setNearbyPlaces([...places]);
        }
      }
    );

    // Search for restaurants
    service.nearbySearch(
      {
        location: location,
        radius: 1000,
        type: 'restaurant',
      },
      (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          results.slice(0, 3).forEach((place, index) => {
            if (place.geometry?.location) {
              places.push({
                id: `restaurant-${index}`,
                name: place.name || 'Restaurant',
                position: {
                  lat: place.geometry.location.lat(),
                  lng: place.geometry.location.lng(),
                },
                type: 'restaurant',
              });
            }
          });
          setNearbyPlaces([...places]);
        }
      }
    );
  };

  const getMarkerIcon = (type: string) => {
    if (typeof google === 'undefined') return undefined;
    
    const colors = {
      police: '#3b82f6',
      hospital: '#ef4444',
      restaurant: '#f59e0b',
    };
    
    return {
      path: google.maps.SymbolPath.CIRCLE,
      fillColor: colors[type as keyof typeof colors] || '#3b82f6',
      fillOpacity: 1,
      strokeColor: '#ffffff',
      strokeWeight: 2,
      scale: 8,
    };
  };

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-lg">
      <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY} libraries={['places']}>
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={currentLocation || defaultCenter}
          zoom={14}
          onLoad={(map) => setMap(map)}
          options={{
            disableDefaultUI: false,
            zoomControl: true,
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: true,
          }}
        >
          {currentLocation && map && typeof google !== 'undefined' && (
            <Marker
              position={currentLocation}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#0ea5e9',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 3,
                scale: 10,
              }}
            />
          )}

          {directions && <DirectionsRenderer directions={directions} />}

          {map && nearbyPlaces.map((place) => (
            <Marker
              key={place.id}
              position={place.position}
              icon={getMarkerIcon(place.type)}
              title={place.name}
            />
          ))}
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default MapView;
