import { useState } from 'react';
import { UserPlus, Trash2, Users, Phone, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

interface Contact {
  id: string;
  name: string;
  phone: string;
}

interface TrustedContactsProps {
  contacts: Contact[];
  onContactsChange: (contacts: Contact[]) => void;
}

const TrustedContacts = ({ contacts, onContactsChange }: TrustedContactsProps) => {
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !phone.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    const newContact: Contact = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
    };

    onContactsChange([...contacts, newContact]);
    toast.success('Contact added successfully');
    setName('');
    setPhone('');
    setIsAddingContact(false);
  };

  const handleRemoveContact = (id: string) => {
    onContactsChange(contacts.filter((contact) => contact.id !== id));
    toast.success('Contact removed');
  };

  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm shadow-elevated border-2 border-border/50 hover:shadow-glow transition-all duration-300">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/15 rounded-xl shadow-md">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-xl flex items-center gap-2">
                <span>👥</span> Trusted Contacts
              </h3>
              <p className="text-sm text-muted-foreground font-medium">Your emergency contacts</p>
            </div>
          </div>
          <Button
            size="sm"
            onClick={() => setIsAddingContact(true)}
            className="gap-2 h-10 px-4 rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-[1.05]"
          >
            <Plus className="h-5 w-5" />
            Add
          </Button>
        </div>

        <div className="space-y-3">
          {contacts.map((contact, index) => (
            <div
              key={contact.id}
              className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-muted/40 to-muted/20 hover:from-muted/60 hover:to-muted/40 border border-border/30 hover:border-primary/30 transition-all duration-300 hover:scale-[1.01] hover:shadow-md group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/15 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-base">{contact.name}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <span>📞</span> {contact.phone}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleRemoveContact(contact.id)}
                className="hover:bg-destructive/15 hover:text-destructive rounded-lg transition-all hover:scale-110"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={isAddingContact} onOpenChange={setIsAddingContact}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Add Trusted Contact</DialogTitle>
            <DialogDescription className="text-base">
              Add a trusted contact who will be notified in case of emergency.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddContact} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-semibold">Name</Label>
              <Input
                id="name"
                placeholder="Enter contact name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 text-base border-2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-semibold">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-12 text-base border-2"
              />
            </div>
            <Button type="submit" className="w-full h-12 text-base font-semibold rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-[1.02]">
              <UserPlus className="h-5 w-5 mr-2" />
              Add Contact
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default TrustedContacts;
