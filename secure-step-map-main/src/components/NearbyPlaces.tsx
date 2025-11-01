import { MapPin, Phone, Navigation } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Place {
  id: string;
  name: string;
  type: 'police' | 'hospital' | 'restaurant';
  distance: string;
}

const NearbyPlaces = () => {
  // Mock data - in real app, this would come from Google Places API
  const places: Place[] = [
    { id: '1', name: 'Central Police Station', type: 'police', distance: '0.3 km' },
    { id: '2', name: 'City Hospital', type: 'hospital', distance: '0.5 km' },
    { id: '3', name: 'Safe Haven Cafe', type: 'restaurant', distance: '0.2 km' },
    { id: '4', name: 'Metro Police Post', type: 'police', distance: '0.7 km' },
  ];

  const getPlaceColor = (type: string) => {
    switch (type) {
      case 'police':
        return 'bg-primary/20';
      case 'hospital':
        return 'bg-destructive/20';
      case 'restaurant':
        return 'bg-warning/20';
      default:
        return 'bg-muted/20';
    }
  };

  const getPlaceIcon = (type: string) => {
    switch (type) {
      case 'police':
        return <Phone className="h-5 w-5 text-primary" />;
      case 'hospital':
        return <MapPin className="h-5 w-5 text-destructive" />;
      case 'restaurant':
        return <Navigation className="h-5 w-5 text-warning" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm shadow-elevated border-2 border-border/50 hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/15 rounded-xl shadow-md">
            <MapPin className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-xl flex items-center gap-2">
              <span>🏥</span> Nearby Safe Places
            </h3>
            <p className="text-sm text-muted-foreground font-medium">Quick access points</p>
          </div>
        </div>

        <div className="space-y-3">
          {places.map((place, index) => (
            <div
              key={place.id}
              className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-muted/40 to-muted/20 hover:from-muted/60 hover:to-muted/40 border border-border/30 hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-md group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${getPlaceColor(place.type)} shadow-sm group-hover:scale-110 transition-transform`}>
                  {getPlaceIcon(place.type)}
                </div>
                <div>
                  <p className="font-semibold text-base">{place.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <span>📍</span> {place.distance}
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="text-xs font-semibold border-2">
                {place.type}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default NearbyPlaces;
