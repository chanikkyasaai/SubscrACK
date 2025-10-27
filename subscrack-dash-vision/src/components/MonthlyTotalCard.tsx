import { TrendingUp } from "lucide-react";

interface MonthlyTotalCardProps {
  total: number;
}

const MonthlyTotalCard = ({ total }: MonthlyTotalCardProps) => {
  return (
    <div className="glass-card glass-card-hover rounded-xl sm:rounded-2xl p-6 sm:p-8 relative overflow-hidden">
      {/* Gradient overlay */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'linear-gradient(135deg, hsl(189 100% 60% / 0.15), hsl(189 100% 40% / 0.05))'
        }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
          <h2 className="text-xs sm:text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Monthly Cost
          </h2>
        </div>
        
        <div className="flex items-baseline gap-1">
          <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            ₹{total.toFixed(2)}
          </span>
          <span className="text-sm sm:text-base md:text-lg text-muted-foreground">/month</span>
        </div>
        
        <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-muted-foreground">
          {total > 0 ? 'Active' : 'All'} subscriptions
        </p>
      </div>
      
      {/* Glow effect */}
      <div 
        className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, hsl(189 100% 60%), transparent)'
        }}
      />
    </div>
  );
};

export default MonthlyTotalCard;
