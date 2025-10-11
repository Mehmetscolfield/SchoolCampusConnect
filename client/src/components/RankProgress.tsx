import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Award } from "lucide-react";

interface RankProgressProps {
  currentRank: string;
  currentPoints: number;
  nextRank: string;
  nextRankPoints: number;
}

export default function RankProgress({
  currentRank,
  currentPoints,
  nextRank,
  nextRankPoints
}: RankProgressProps) {
  const progress = (currentPoints / nextRankPoints) * 100;
  
  return (
    <Card className="p-4" data-testid="card-rank-progress">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground" data-testid="text-current-rank">{currentRank}</span>
        </div>
        <Badge variant="outline" className="text-xs" data-testid="badge-points">
          <Award className="w-3 h-3 mr-1" />
          {currentPoints} pts
        </Badge>
      </div>

      <div className="relative">
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-pink-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
            data-testid="progress-bar"
          />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground" data-testid="text-progress">
            {Math.round(progress)}% to {nextRank}
          </span>
          <span className="text-xs text-muted-foreground" data-testid="text-remaining">
            {nextRankPoints - currentPoints} pts needed
          </span>
        </div>
      </div>
    </Card>
  );
}
