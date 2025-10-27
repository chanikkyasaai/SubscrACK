import { Calendar, DollarSign } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface Subscription {
  id: string;
  name: string;
  monthlyCost: number;
  renewalDate: string;
  isActive: boolean;
}

interface SubscriptionCardProps {
  subscription: Subscription;
  onToggle: (id: string) => void;
}

const SubscriptionCard = ({ subscription, onToggle }: SubscriptionCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div 
      className={`glass-card glass-card-hover rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 transition-all duration-300 ${
        !subscription.isActive ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 sm:mb-3 truncate">
            {subscription.name}
          </h3>
          
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
              <span className="text-foreground font-bold">
                ₹{subscription.monthlyCost.toFixed(2)}
              </span>
              <span className="text-muted-foreground text-xs">/mo</span>
            </div>
            
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-muted-foreground">
                {formatDate(subscription.renewalDate)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1.5 sm:gap-2 flex-shrink-0">
          <Switch
            checked={subscription.isActive}
            onCheckedChange={() => onToggle(subscription.id)}
            className="data-[state=checked]:bg-primary scale-90 sm:scale-100"
          />
          <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
            {subscription.isActive ? 'Active' : 'Off'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionCard;
