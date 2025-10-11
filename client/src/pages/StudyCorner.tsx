import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PostCard from "@/components/PostCard";
import { Search, Plus, BookOpen, Filter, TrendingUp, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { postsApi } from "@/lib/api";

export default function StudyCorner() {
  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");

  const subjects = ["All Subjects", "Math", "Physics", "Chemistry", "Biology", "History", "English", "Computer Science"];

  // Fetch posts from API
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["/api/posts", { status: "approved", category: "Study Corner" }],
    queryFn: () => postsApi.getAll({ status: "approved", category: "Study Corner" }),
  });

  const filteredPosts = (posts as any[]).filter((post: any) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = subjectFilter === "all" || 
                          (post.tags && post.tags.some((tag: string) => tag.toLowerCase() === subjectFilter.toLowerCase()));
    return matchesSearch && matchesSubject;
  });

  const sortedPosts = [...filteredPosts].sort((a: any, b: any) => {
    if (sortBy === "popular") return b.upvotes - a.upvotes;
    if (sortBy === "discussed") return (b.comments?.length || 0) - (a.comments?.length || 0);
    return 0; // recent is default order
  });

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <header className="border-b border-border bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-lg bg-primary/10">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Study Corner</h1>
              <p className="text-muted-foreground">Ask questions, share knowledge, and help each other succeed</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-3 mt-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-posts"
              />
            </div>
            
            <Select value={subjectFilter} onValueChange={setSubjectFilter}>
              <SelectTrigger className="w-full md:w-48" data-testid="select-subject-filter">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="All Subjects" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((subject, idx) => (
                  <SelectItem key={idx} value={subject === "All Subjects" ? "all" : subject.toLowerCase()}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-40" data-testid="select-sort">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Recent
                  </div>
                </SelectItem>
                <SelectItem value="popular">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Popular
                  </div>
                </SelectItem>
                <SelectItem value="discussed">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Most Discussed
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            <Button variant="default" data-testid="button-new-question">
              <Plus className="w-4 h-4 mr-2" />
              Ask Question
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">
                  {filteredPosts.length} {filteredPosts.length === 1 ? 'Question' : 'Questions'}
                </h2>
                <Badge variant="secondary" className="text-xs">
                  Showing {sortBy === "recent" ? "most recent" : sortBy === "popular" ? "most popular" : "most discussed"}
                </Badge>
              </div>

              {isLoading ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">Loading posts...</p>
                </Card>
              ) : sortedPosts.length > 0 ? (
                sortedPosts.map((post: any) => (
                  <PostCard 
                    key={post.id} 
                    id={post.id}
                    title={post.title}
                    content={post.content}
                    author={post.author || { name: "Unknown", role: "Student", meritPoints: 0 }}
                    category={post.category}
                    status={post.status}
                    upvotes={post.upvotes}
                    comments={post.comments?.length || 0}
                    createdAt={new Date(post.createdAt).toLocaleDateString()}
                    tags={post.tags || []}
                  />
                ))
              ) : (
                <Card className="p-12 text-center">
                  <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No questions found</h3>
                  <p className="text-muted-foreground mb-4">Try adjusting your filters or be the first to ask!</p>
                  <Button variant="default" data-testid="button-ask-first">
                    <Plus className="w-4 h-4 mr-2" />
                    Ask First Question
                  </Button>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Quick Tips</h3>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <p className="text-sm font-medium text-foreground mb-1">Be Specific</p>
                    <p className="text-xs text-muted-foreground">Include subject, topic, and what you've tried</p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                    <p className="text-sm font-medium text-foreground mb-1">Search First</p>
                    <p className="text-xs text-muted-foreground">Your question might already be answered</p>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                    <p className="text-sm font-medium text-foreground mb-1">Help Others</p>
                    <p className="text-xs text-muted-foreground">Earn merit points by providing solutions</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Popular Subjects</h3>
                <div className="flex flex-wrap gap-2">
                  {["Math", "Physics", "Chemistry", "Biology", "History", "English"].map((subject) => (
                    <Badge
                      key={subject}
                      variant="secondary"
                      className="cursor-pointer hover-elevate"
                      onClick={() => setSubjectFilter(subject.toLowerCase())}
                      data-testid={`badge-subject-${subject.toLowerCase()}`}
                    >
                      {subject}
                    </Badge>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Study Corner Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Questions</span>
                    <span className="text-sm font-semibold text-foreground">1,284</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Solved Today</span>
                    <span className="text-sm font-semibold text-green-500">23</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Helpers</span>
                    <span className="text-sm font-semibold text-primary">156</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
