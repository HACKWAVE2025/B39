import { useState } from 'react';
import { Shield } from 'lucide-react';
import MapView from '@/components/MapView';
import SearchBar from '@/components/SearchBar';
import SafetyScore from '@/components/SafetyScore';
import SOSButton from '@/components/SOSButton';
import TrustedContacts from '@/components/TrustedContacts';
import NearbyPlaces from '@/components/NearbyPlaces';

interface Contact {
  id: string;
  name: string;
  phone: string;
}

const Index = () => {
  const [destination, setDestination] = useState<string | null>(null);
  const [safetyScore, setSafetyScore] = useState(85);
  const [routeInfo, setRouteInfo] = useState<{ distance: number; duration: number } | null>(null);
  const [trustedContacts, setTrustedContacts] = useState<Contact[]>([
    { id: '1', name: 'Emergency Contact', phone: '112' },
  ]);

  const handleSearch = (dest: string) => {
    setDestination(dest);
    // Calculate safety score based on route (mock calculation)
    const randomScore = Math.floor(Math.random() * 30) + 60;
    setSafetyScore(randomScore);
  };

  const handleRouteCalculated = (distance: number, duration: number) => {
    setRouteInfo({ distance, duration });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-md border-b border-border/50 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl shadow-[0_0_20px_rgba(56,189,248,0.3)] animate-pulse">
              <Shield className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                SafeWalk
              </h1>
              <p className="text-sm text-muted-foreground font-medium">Your Safety Companion 🛡️</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Controls */}
          <div className="lg:col-span-1 space-y-6 animate-fade-in">
            {/* Search */}
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-300">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="text-2xl">📍</span>
                Where to?
              </h2>
              <SearchBar onSearch={handleSearch} />
            </div>

            {/* Safety Score */}
            {destination && (
              <SafetyScore
                score={safetyScore}
                distance={routeInfo?.distance}
                duration={routeInfo?.duration}
              />
            )}

            {/* SOS Button */}
            <SOSButton trustedContacts={trustedContacts} />

            {/* Nearby Places */}
            <NearbyPlaces />
          </div>

          {/* Middle Column - Map */}
          <div className="lg:col-span-2 space-y-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border-2 border-border/50 shadow-elevated hover:shadow-[0_12px_40px_-8px_hsl(195_85%_45%/0.25)] transition-all duration-300">
              <MapView
                destination={destination}
                onRouteCalculated={handleRouteCalculated}
              />
            </div>

            {/* Trusted Contacts */}
            <TrustedContacts
              contacts={trustedContacts}
              onContactsChange={setTrustedContacts}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
