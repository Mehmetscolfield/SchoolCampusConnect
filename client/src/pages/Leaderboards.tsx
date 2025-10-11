import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LeaderboardCard from "@/components/LeaderboardCard";
import { Trophy, Award, Zap, BookOpen } from "lucide-react";

export default function Leaderboards() {
  const overallLeaders = [
    { rank: 1, name: "Emma Wilson", category: "Overall", points: 1250, trend: 'up' as const },
    { rank: 2, name: "David Park", category: "Overall", points: 980, trend: 'up' as const },
    { rank: 3, name: "Sophie Martinez", category: "Overall", points: 875 },
    { rank: 4, name: "James Lee", category: "Overall", points: 720 },
    { rank: 5, name: "Olivia Brown", category: "Overall", points: 650 },
  ];

  const sportsLeaders = [
    { rank: 1, name: "Mike Johnson", category: "Sports", points: 450 },
    { rank: 2, name: "Sarah Chen", category: "Sports", points: 380 },
    { rank: 3, name: "Alex Kumar", category: "Sports", points: 320 },
  ];

  const academicLeaders = [
    { rank: 1, name: "Emily Chen", category: "Academics", points: 890 },
    { rank: 2, name: "Daniel Kim", category: "Academics", points: 765 },
    { rank: 3, name: "Rachel Adams", category: "Academics", points: 690 },
  ];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="border-b border-border bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Leaderboards</h1>
          </div>
          <p className="text-muted-foreground">See who's leading the pack this month</p>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs defaultValue="overall" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overall" data-testid="tab-overall">
                <Award className="w-4 h-4 mr-2" />
                Overall
              </TabsTrigger>
              <TabsTrigger value="sports" data-testid="tab-sports">
                <Zap className="w-4 h-4 mr-2" />
                Sports
              </TabsTrigger>
              <TabsTrigger value="academics" data-testid="tab-academics">
                <BookOpen className="w-4 h-4 mr-2" />
                Academics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overall" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LeaderboardCard
                title="Most Merit Points"
                period="monthly"
                entries={overallLeaders}
                timeRemaining="12d 5h"
              />
              <LeaderboardCard
                title="All Time Leaders"
                period="alltime"
                entries={overallLeaders}
              />
            </TabsContent>

            <TabsContent value="sports" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LeaderboardCard
                title="Most Active Athletes"
                period="monthly"
                entries={sportsLeaders}
                timeRemaining="12d 5h"
              />
            </TabsContent>

            <TabsContent value="academics" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LeaderboardCard
                title="Top Academic Performers"
                period="monthly"
                entries={academicLeaders}
                timeRemaining="12d 5h"
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
