import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  category: string;
  points: number;
  trend?: 'up' | 'down' | 'same';
}

interface LeaderboardCardProps {
  title: string;
  period: 'weekly' | 'monthly' | 'alltime';
  entries: LeaderboardEntry[];
  timeRemaining?: string;
}

export default function LeaderboardCard({ title, period, entries, timeRemaining }: LeaderboardCardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="text-muted-foreground font-semibold">#{rank}</span>;
    }
  };

  const getPeriodBadge = () => {
    const variants = {
      weekly: 'This Week',
      monthly: 'This Month',
      alltime: 'All Time'
    };
    return variants[period];
  };

  return (
    <Card className="p-6" data-testid="card-leaderboard">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-1" data-testid="text-leaderboard-title">{title}</h3>
          <Badge variant="secondary" className="text-xs" data-testid="badge-period">{getPeriodBadge()}</Badge>
        </div>
        {timeRemaining && (
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Resets in</p>
            <p className="text-sm font-semibold text-primary" data-testid="text-time-remaining">{timeRemaining}</p>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center gap-3 p-3 rounded-lg ${
              entry.rank <= 3 ? 'bg-primary/5' : 'bg-secondary/50'
            } hover-elevate`}
            data-testid={`leaderboard-entry-${entry.rank}`}
          >
            <div className="flex items-center justify-center w-8">
              {getRankIcon(entry.rank)}
            </div>

            <Avatar className="w-9 h-9">
              <AvatarFallback className={entry.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-primary/20 text-primary'}>
                {entry.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm" data-testid={`text-name-${entry.rank}`}>{entry.name}</p>
              <p className="text-xs text-muted-foreground" data-testid={`text-category-${entry.rank}`}>{entry.category}</p>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4 text-primary" />
                <span className="font-semibold text-primary" data-testid={`text-points-${entry.rank}`}>{entry.points}</span>
              </div>
              {entry.trend === 'up' && (
                <TrendingUp className="w-3 h-3 text-green-500 ml-auto" />
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
