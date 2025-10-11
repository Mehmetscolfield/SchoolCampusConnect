import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import PostCard from "@/components/PostCard";
import { AlertCircle, Clock } from "lucide-react";
import { useState } from "react";

export default function Moderation() {
  const [pendingCount, setPendingCount] = useState(3);
  const [flaggedCount, setFlaggedCount] = useState(2);

  const handleApprove = (id: string) => {
    console.log('Approved:', id);
    setPendingCount(prev => prev - 1);
  };

  const handleReject = (id: string) => {
    console.log('Rejected:', id);
    setPendingCount(prev => prev - 1);
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="border-b border-border bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">Moderation Queue</h1>
          <p className="text-muted-foreground">Review and approve pending content</p>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <Tabs defaultValue="pending" className="space-y-6">
            <TabsList>
              <TabsTrigger value="pending" data-testid="tab-pending">
                <Clock className="w-4 h-4 mr-2" />
                Pending
                <Badge variant="secondary" className="ml-2">{pendingCount}</Badge>
              </TabsTrigger>
              <TabsTrigger value="flagged" data-testid="tab-flagged">
                <AlertCircle className="w-4 h-4 mr-2" />
                Flagged
                <Badge variant="destructive" className="ml-2">{flaggedCount}</Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              <PostCard
                id="pending-1"
                title="Need help with calculus homework"
                content="Can someone explain derivatives to me? I'm really confused about the chain rule and how to apply it."
                author={{ name: "Alex Kumar", role: "Student", meritPoints: 120 }}
                category="Study Corner"
                status="pending"
                upvotes={0}
                comments={0}
                createdAt="5 minutes ago"
                tags={["Math", "Calculus"]}
                isModerator={true}
                onApprove={handleApprove}
                onReject={handleReject}
              />
              <PostCard
                id="pending-2"
                title="Soccer practice schedule change"
                content="Hey team, practice is moved to Thursday this week because of the weather forecast."
                author={{ name: "Coach Williams", role: "Teacher", meritPoints: 450 }}
                category="Sports"
                status="pending"
                upvotes={0}
                comments={0}
                createdAt="15 minutes ago"
                tags={["Soccer", "Schedule"]}
                isModerator={true}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            </TabsContent>

            <TabsContent value="flagged" className="space-y-4">
              <PostCard
                id="flagged-1"
                title="This is inappropriate content"
                content="This post has been automatically flagged by our AI moderation system for containing potentially inappropriate language."
                author={{ name: "Unknown User", role: "Student", meritPoints: 50 }}
                category="Off-Topic"
                status="flagged"
                upvotes={0}
                comments={0}
                createdAt="2 minutes ago"
                isModerator={true}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
