import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Gift, Sparkles } from "lucide-react";
import { useState } from "react";

interface RewardCardProps {
  id: string;
  title: string;
  description: string;
  cost: number;
  type: 'digital' | 'real';
  available: boolean;
  userPoints: number;
}

export default function RewardCard({ id, title, description, cost, type, available, userPoints }: RewardCardProps) {
  const [isRedeeming, setIsRedeeming] = useState(false);
  const canAfford = userPoints >= cost;
  
  const handleRedeem = () => {
    setIsRedeeming(true);
    console.log('Redeeming reward:', id);
    setTimeout(() => setIsRedeeming(false), 1000);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`card-reward-${id}`}>
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-primary/10">
          {type === 'digital' ? (
            <Sparkles className="w-6 h-6 text-primary" />
          ) : (
            <Gift className="w-6 h-6 text-primary" />
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-semibold text-foreground" data-testid="text-reward-title">{title}</h3>
            <Badge variant={type === 'digital' ? 'secondary' : 'outline'} className="text-xs" data-testid="badge-reward-type">
              {type === 'digital' ? 'Digital' : 'Physical'}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground mb-4" data-testid="text-reward-description">{description}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Award className="w-5 h-5 text-primary" />
              <span className="text-lg font-bold text-primary" data-testid="text-reward-cost">{cost}</span>
              <span className="text-sm text-muted-foreground">points</span>
            </div>

            <Button
              variant={canAfford ? "default" : "outline"}
              size="sm"
              onClick={handleRedeem}
              disabled={!canAfford || !available || isRedeeming}
              data-testid={`button-redeem-${id}`}
            >
              {isRedeeming ? 'Redeeming...' : !available ? 'Unavailable' : !canAfford ? 'Not Enough Points' : 'Redeem'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
