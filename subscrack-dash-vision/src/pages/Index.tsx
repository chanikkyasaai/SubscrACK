import { useState, useEffect } from "react";
import MonthlyTotalCard from "@/components/MonthlyTotalCard";
import SubscriptionCard from "@/components/SubscriptionCard";
import AddSubscriptionDialog from "@/components/AddSubscriptionDialog";
import { Layers } from "lucide-react";

interface Subscription {
  id: string;
  name: string;
  monthlyCost: number;
  renewalDate: string;
  isActive: boolean;
}

const Index = () => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSubscriptions = async () => {
    try {
      const response = await fetch('/api/subscriptions');
      
      if (!response.ok) {
        throw new Error('Failed to fetch subscriptions');
      }
      
      const result = await response.json();
      
      // Map API response to component format
      // API returns: { id, name, cost, renewalDate, isActive, category }
      // Component expects: { id, name, monthlyCost, renewalDate, isActive }
      const mappedSubscriptions = result.data.map((item: any) => ({
        id: item.id.toString(),
        name: item.name,
        monthlyCost: item.cost,
        renewalDate: item.renewalDate,
        isActive: item.isActive,
      }));
      
      setSubscriptions(mappedSubscriptions);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const calculateMonthlyTotal = () => {
    return subscriptions
      .filter((sub) => sub.isActive)
      .reduce((total, sub) => total + sub.monthlyCost, 0);
  };

  const handleToggleActive = (id: string) => {
    setSubscriptions((prev) =>
      prev.map((sub) =>
        sub.id === id ? { ...sub, isActive: !sub.isActive } : sub
      )
    );
  };

  const handleAddSubscription = (newSub: Omit<Subscription, "id" | "isActive">) => {
    const subscription: Subscription = {
      ...newSub,
      id: Date.now().toString(),
      isActive: true,
    };
    setSubscriptions((prev) => [subscription, ...prev]);
  };

  return (
    <div className="min-h-screen relative">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(189 100% 60%) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12 max-w-7xl">
        {/* Header */}
        <header className="mb-8 sm:mb-10 md:mb-12 text-center">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Layers className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
              Subscr<span className="text-primary">ACK</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg px-4">
            Track all your subscriptions in one beautiful dashboard
          </p>
        </header>

        {/* Monthly Total */}
        <div className="mb-6 sm:mb-8">
          <MonthlyTotalCard total={calculateMonthlyTotal()} />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Your Subscriptions
            <span className="ml-2 sm:ml-3 text-base sm:text-lg text-muted-foreground font-medium">
              ({subscriptions.length})
            </span>
          </h2>
          <AddSubscriptionDialog onAdd={handleAddSubscription} />
        </div>

        {/* Subscriptions Grid */}
        {loading ? (
          <div className="glass-card rounded-2xl p-8 sm:p-12 md:p-16 text-center">
            <p className="text-muted-foreground text-base sm:text-lg">
              Loading subscriptions...
            </p>
          </div>
        ) : subscriptions.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 sm:p-12 md:p-16 text-center">
            <p className="text-muted-foreground text-base sm:text-lg">
              No subscriptions yet. Add your first one to get started!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {subscriptions.map((subscription) => (
              <SubscriptionCard
                key={subscription.id}
                subscription={subscription}
                onToggle={handleToggleActive}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
