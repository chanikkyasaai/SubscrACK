import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddSubscriptionDialogProps {
  onAdd: (subscription: {
    name: string;
    monthlyCost: number;
    renewalDate: string;
  }) => void;
}

const AddSubscriptionDialog = ({ onAdd }: AddSubscriptionDialogProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [cost, setCost] = useState("");
  const [date, setDate] = useState<Date>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !cost || !date) return;
    
    onAdd({
      name,
      monthlyCost: parseFloat(cost),
      renewalDate: date.toISOString(),
    });
    
    // Reset form
    setName("");
    setCost("");
    setDate(undefined);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg"
          className="glass-card glass-card-hover bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-lg text-sm sm:text-base w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
          Add Subscription
        </Button>
      </DialogTrigger>
      <DialogContent className="glass-card border-glass-border sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-foreground">
              Add New Subscription
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Enter the details of your new subscription below.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-6 py-6">
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-foreground">
                Subscription Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Netflix, Spotify, etc."
                className="glass-card border-glass-border text-foreground"
                required
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="cost" className="text-foreground">
                Monthly Cost
              </Label>
              <Input
                id="cost"
                type="number"
                step="0.01"
                min="0"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                placeholder="9.99"
                className="glass-card border-glass-border text-foreground"
                required
              />
            </div>
            
            <div className="grid gap-2">
              <Label className="text-foreground">Renewal Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "glass-card border-glass-border justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="glass-card border-glass-border w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
              disabled={!name || !cost || !date}
            >
              Add Subscription
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddSubscriptionDialog;
