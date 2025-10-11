import { Card } from "@/components/ui/card";
import { Flame, Calendar } from "lucide-react";

interface StreakWidgetProps {
  currentStreak: number;
  longestStreak: number;
}

export default function StreakWidget({ currentStreak, longestStreak }: StreakWidgetProps) {
  return (
    <Card className="p-4" data-testid="card-streak">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
          <Flame className={`w-12 h-12 relative ${currentStreak > 0 ? 'text-primary animate-pulse' : 'text-muted-foreground'}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold text-foreground" data-testid="text-current-streak">{currentStreak}</span>
            <span className="text-sm text-muted-foreground">day streak</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span data-testid="text-longest-streak">Longest: {longestStreak} days</span>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-muted-foreground mb-1">Daily bonus</p>
          <div className="flex items-center gap-1">
            <span className="text-lg font-semibold text-primary" data-testid="text-bonus-points">+3</span>
            <span className="text-xs text-muted-foreground">points</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
