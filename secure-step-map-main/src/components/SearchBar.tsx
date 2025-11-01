import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  onSearch: (destination: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [destination, setDestination] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      onSearch(destination);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 group-focus-within:text-primary transition-colors" />
          <Input
            type="text"
            placeholder="Enter your destination..."
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="pl-12 h-14 bg-background/80 backdrop-blur-sm border-2 border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/20 rounded-xl text-base transition-all shadow-sm hover:shadow-md"
          />
        </div>
        <Button 
          type="submit" 
          size="lg" 
          className="px-8 h-14 rounded-xl shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-primary to-accent"
        >
          Search
        </Button>
      </div>
    </form>
  );
};

export default SearchBar;
