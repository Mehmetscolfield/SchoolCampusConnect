import RewardCard from "@/components/RewardCard";
import { Gift } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Rewards() {
  const userPoints = 245;

  const rewards = [
    {
      id: "1",
      title: "Custom Profile Banner",
      description: "Unlock the ability to set a custom banner on your profile",
      cost: 200,
      type: 'digital' as const,
      available: true,
    },
    {
      id: "2",
      title: "Purple Name Color",
      description: "Stand out with a special purple color for your username",
      cost: 150,
      type: 'digital' as const,
      available: true,
    },
    {
      id: "3",
      title: "School Merchandise Voucher",
      description: "$10 voucher for school merchandise store",
      cost: 500,
      type: 'real' as const,
      available: true,
    },
    {
      id: "4",
      title: "Skip Homework Pass",
      description: "One-time pass to skip a homework assignment (with teacher approval)",
      cost: 800,
      type: 'real' as const,
      available: true,
    },
    {
      id: "5",
      title: "Priority Seat at Events",
      description: "Get priority seating at school events for one semester",
      cost: 1000,
      type: 'real' as const,
      available: false,
    },
    {
      id: "6",
      title: "Lunch with Principal",
      description: "Have lunch with the principal and share your ideas",
      cost: 1500,
      type: 'real' as const,
      available: true,
    },
  ];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="border-b border-border bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Gift className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Rewards Shop</h1>
            </div>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Your Points:</span>
                <Badge variant="default" className="text-base px-3">
                  {userPoints}
                </Badge>
              </div>
            </Card>
          </div>
          <p className="text-muted-foreground">Redeem your merit points for awesome rewards</p>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map(reward => (
              <RewardCard key={reward.id} {...reward} userPoints={userPoints} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
