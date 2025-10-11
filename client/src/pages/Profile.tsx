import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BadgeDisplay from "@/components/BadgeDisplay";
import PostCard from "@/components/PostCard";
import { Award, Flame, Users, Zap, Settings } from "lucide-react";

export default function Profile() {
  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <div className="h-32 bg-gradient-to-r from-primary/20 to-pink-500/20" />
      
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative -mt-16 mb-6">
            <div className="flex items-end gap-6">
              <Avatar className="w-32 h-32 border-4 border-background">
                <AvatarFallback className="bg-primary/20 text-primary text-4xl">SC</AvatarFallback>
              </Avatar>
              <div className="flex-1 pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-1">Sarah Chen</h1>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary">Student</Badge>
                      <Badge variant="outline" className="border-primary text-primary">Bronze Scholar</Badge>
                      <span className="text-sm text-muted-foreground">Joined 3 months ago</span>
                    </div>
                  </div>
                  <Button variant="outline" data-testid="button-settings">
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">245</p>
                  <p className="text-sm text-muted-foreground">Merit Points</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/10">
                  <Flame className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">7</p>
                  <p className="text-sm text-muted-foreground">Day Streak</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Users className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">23</p>
                  <p className="text-sm text-muted-foreground">Posts</p>
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Zap className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">89</p>
                  <p className="text-sm text-muted-foreground">Helpful Replies</p>
                </div>
              </div>
            </Card>
          </div>

          <Tabs defaultValue="badges" className="space-y-6">
            <TabsList>
              <TabsTrigger value="badges" data-testid="tab-badges">Badges</TabsTrigger>
              <TabsTrigger value="posts" data-testid="tab-posts">Posts</TabsTrigger>
              <TabsTrigger value="activity" data-testid="tab-activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="badges">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <BadgeDisplay icon={Flame} name="Streak Master" description="7 day login streak" earned={true} />
                <BadgeDisplay icon={Award} name="Top Contributor" description="50 approved posts" earned={true} />
                <BadgeDisplay icon={Users} name="Helpful Hero" description="25 solutions marked" earned={false} />
                <BadgeDisplay icon={Zap} name="Quick Responder" description="First to answer 10x" earned={false} />
              </div>
            </TabsContent>

            <TabsContent value="posts" className="space-y-4">
              <PostCard
                id="user-1"
                title="How to prepare for the upcoming physics exam?"
                content="I'm struggling with electromagnetic induction and need some study tips."
                author={{ name: "Sarah Chen", role: "Student", meritPoints: 245 }}
                category="Study Corner"
                status="approved"
                upvotes={12}
                comments={8}
                createdAt="2 hours ago"
                tags={["Physics", "Exams"]}
              />
            </TabsContent>

            <TabsContent value="activity">
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Earned 20 merit points for solution marked</span>
                    <span className="text-xs text-muted-foreground ml-auto">2 hours ago</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Flame className="w-4 h-4 text-yellow-500" />
                    <span className="text-muted-foreground">Maintained 7 day login streak</span>
                    <span className="text-xs text-muted-foreground ml-auto">1 day ago</span>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
