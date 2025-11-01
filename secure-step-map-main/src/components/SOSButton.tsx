import { AlertCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useState } from 'react';

interface SOSButtonProps {
  trustedContacts: Array<{ name: string; phone: string }>;
}

const SOSButton = ({ trustedContacts }: SOSButtonProps) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const confirmSOS = () => {
    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          
          const locationUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}`;
          const message = `🚨 EMERGENCY! I need help. My current location: ${locationUrl}`;

          // Alert trusted contacts
          trustedContacts.forEach((contact) => {
            // In a real app, this would send SMS or call
            console.log(`Alerting ${contact.name} (${contact.phone}): ${message}`);
          });

          toast.error('Emergency Alert Sent!', {
            description: `Notified ${trustedContacts.length} trusted contacts with your location.`,
            duration: 10000,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          toast.error('Could not get your location', {
            description: 'Please enable location services.',
          });
        }
      );
    }
    
    setShowConfirm(false);
  };

  const handleSOSClick = () => {
    setShowConfirm(true);
  };

  return (
    <>
      <Card className="p-6 bg-gradient-to-br from-emergency/15 to-destructive/10 backdrop-blur-sm border-2 border-emergency/30 shadow-[0_4px_24px_-4px_hsl(350_85%_65%/0.3)] hover:shadow-[0_8px_32px_-6px_hsl(350_85%_65%/0.5)] transition-all duration-300 hover:-translate-y-1">
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emergency/25 rounded-xl animate-pulse shadow-lg">
              <AlertCircle className="h-7 w-7 text-emergency" />
            </div>
            <div>
              <h3 className="font-bold text-xl flex items-center gap-2">
                <span>🚨</span> Emergency SOS
              </h3>
              <p className="text-sm text-muted-foreground font-medium">Instant alert to your contacts</p>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full bg-gradient-to-r from-emergency via-destructive to-emergency hover:from-emergency/90 hover:via-destructive/90 hover:to-emergency/90 text-emergency-foreground font-bold h-16 text-xl shadow-[0_4px_24px_-4px_hsl(350_85%_65%/0.4)] hover:shadow-[0_8px_32px_-6px_hsl(350_85%_65%/0.6)] transition-all hover:scale-[1.02] active:scale-[0.98] rounded-xl animate-pulse"
            onClick={handleSOSClick}
          >
            <AlertCircle className="h-7 w-7 mr-3 animate-bounce" />
            ACTIVATE SOS
          </Button>
        </div>
      </Card>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-5 w-5" />
              Confirm Emergency Alert
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>This will immediately:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Alert all your trusted contacts</li>
                <li>Share your current location</li>
                <li>Call emergency services (112)</li>
              </ul>
              <p className="font-semibold mt-4">
                Are you sure you want to send an emergency alert?
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmSOS}
              className="bg-destructive hover:bg-destructive/90"
            >
              <Phone className="mr-2 h-4 w-4" />
              Yes, Send Alert
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SOSButton;
