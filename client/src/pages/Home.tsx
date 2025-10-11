import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PostCard from "@/components/PostCard";
import LeaderboardCard from "@/components/LeaderboardCard";
import StreakWidget from "@/components/StreakWidget";
import RankProgress from "@/components/RankProgress";
import CategoryCard from "@/components/CategoryCard";
import { Plus, Search, Bell, BookOpen, Trophy, Lightbulb, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("feed");

  const leaderboardEntries = [
    { rank: 1, name: "Emma Wilson", category: "Overall", points: 1250, trend: 'up' as const },
    { rank: 2, name: "David Park", category: "Overall", points: 980 },
    { rank: 3, name: "Sophie Martinez", category: "Overall", points: 875 },
  ];

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4 gap-4">
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search posts, users, categories..."
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
              <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                3
              </Badge>
            </Button>
            <Button variant="default" data-testid="button-create-post">
              <Plus className="w-4 h-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StreakWidget currentStreak={7} longestStreak={14} />
                <RankProgress
                  currentRank="Bronze Scholar"
                  currentPoints={245}
                  nextRank="Silver Scholar"
                  nextRankPoints={500}
                />
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="feed" data-testid="tab-feed">Feed</TabsTrigger>
                  <TabsTrigger value="trending" data-testid="tab-trending">Trending</TabsTrigger>
                  <TabsTrigger value="categories" data-testid="tab-categories">Categories</TabsTrigger>
                </TabsList>

                <TabsContent value="feed" className="space-y-4 mt-4">
                  <PostCard
                    id="1"
                    title="How to prepare for the upcoming physics exam?"
                    content="I'm struggling with electromagnetic induction and need some study tips. Has anyone found good resources or practice problems? Would appreciate any help!"
                    author={{ name: "Sarah Chen", role: "Student", meritPoints: 245 }}
                    category="Study Corner"
                    status="approved"
                    upvotes={12}
                    comments={8}
                    createdAt="2 hours ago"
                    tags={["Physics", "Exams", "Study Tips"]}
                  />
                  <PostCard
                    id="2"
                    title="Basketball team tryouts next week!"
                    content="Hey everyone! The basketball team is having tryouts next Monday after school. All skill levels welcome."
                    author={{ name: "Mike Johnson", role: "Teacher", meritPoints: 890 }}
                    category="Sports"
                    status="approved"
                    upvotes={15}
                    comments={5}
                    createdAt="4 hours ago"
                    tags={["Basketball", "Sports"]}
                  />
                </TabsContent>

                <TabsContent value="trending" className="space-y-4 mt-4">
                  <PostCard
                    id="3"
                    title="Amazing science fair projects this year!"
                    content="Just attended the science fair and was blown away by the creativity. Check out these innovative projects!"
                    author={{ name: "Emma Wilson", role: "Student", meritPoints: 1250 }}
                    category="Project Showcase"
                    status="approved"
                    upvotes={45}
                    comments={23}
                    createdAt="1 day ago"
                    tags={["Science", "Projects", "Innovation"]}
                  />
                </TabsContent>

                <TabsContent value="categories" className="space-y-4 mt-4">
                  <CategoryCard
                    icon={BookOpen}
                    name="Study Corner"
                    description="Ask questions, share study tips, and help each other succeed"
                    postCount={142}
                    color="bg-primary/10 text-primary"
                  />
                  <CategoryCard
                    icon={Trophy}
                    name="Sports & Activities"
                    description="Discuss teams, events, and extracurricular activities"
                    postCount={89}
                    color="bg-green-500/10 text-green-500"
                  />
                  <CategoryCard
                    icon={Lightbulb}
                    name="Project Showcase"
                    description="Share your amazing projects and get feedback"
                    postCount={56}
                    color="bg-yellow-500/10 text-yellow-500"
                  />
                  <CategoryCard
                    icon={Users}
                    name="Off-Topic"
                    description="Chat about anything and everything school-related"
                    postCount={234}
                    color="bg-blue-500/10 text-blue-500"
                  />
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Wall of Glory</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-yellow-500/10 to-primary/10">
                    <Trophy className="w-6 h-6 text-yellow-500" />
                    <div>
                      <p className="font-semibold text-sm">Emma Wilson</p>
                      <p className="text-xs text-muted-foreground">Top Contributor This Month</p>
                    </div>
                  </div>
                </div>
              </Card>

              <LeaderboardCard
                title="Top Contributors"
                period="monthly"
                entries={leaderboardEntries}
                timeRemaining="12d 5h"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
