import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThumbsUp, MessageSquare, Award, AlertCircle, CheckCircle } from "lucide-react";
import { useState } from "react";

interface PostCardProps {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    role: string;
    meritPoints: number;
  };
  category: string;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  upvotes: number;
  comments: number;
  createdAt: string;
  tags?: string[];
  isModerator?: boolean;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
}

export default function PostCard({
  id,
  title,
  content,
  author,
  category,
  status,
  upvotes,
  comments,
  createdAt,
  tags = [],
  isModerator = false,
  onApprove,
  onReject,
}: PostCardProps) {
  const [localUpvotes, setLocalUpvotes] = useState(upvotes);
  const [hasUpvoted, setHasUpvoted] = useState(false);

  const handleUpvote = () => {
    if (!hasUpvoted) {
      setLocalUpvotes(localUpvotes + 1);
      setHasUpvoted(true);
      console.log('Post upvoted:', id);
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="border-yellow-500/50 text-yellow-500" data-testid={`badge-status-${id}`}>Awaiting Review</Badge>;
      case 'flagged':
        return <Badge variant="outline" className="border-destructive/50 text-destructive" data-testid={`badge-status-${id}`}>Flagged</Badge>;
      case 'approved':
        return <Badge variant="outline" className="border-green-500/50 text-green-500" data-testid={`badge-status-${id}`}><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="border-muted-foreground/50 text-muted-foreground" data-testid={`badge-status-${id}`}>Rejected</Badge>;
    }
  };

  const borderClass = status === 'pending' ? 'border-l-4 border-l-yellow-500' : 
                      status === 'flagged' ? 'border-l-4 border-l-destructive' : '';

  return (
    <Card className={`p-6 hover-elevate ${borderClass}`} data-testid={`card-post-${id}`}>
      <div className="flex items-start gap-4">
        <Avatar className="w-10 h-10" data-testid={`avatar-author-${id}`}>
          <AvatarFallback className="bg-primary/20 text-primary">
            {author.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-1" data-testid={`text-title-${id}`}>{title}</h3>
              <div className="flex items-center gap-2 flex-wrap text-sm text-muted-foreground">
                <span data-testid={`text-author-${id}`}>{author.name}</span>
                <span>•</span>
                <Badge variant="secondary" className="text-xs" data-testid={`badge-role-${id}`}>{author.role}</Badge>
                <span>•</span>
                <span data-testid={`text-time-${id}`}>{createdAt}</span>
                <span>•</span>
                <Badge variant="outline" className="text-xs" data-testid={`badge-category-${id}`}>{category}</Badge>
              </div>
            </div>
            {getStatusBadge()}
          </div>

          <p className="text-secondary-foreground mb-4 line-clamp-3" data-testid={`text-content-${id}`}>{content}</p>

          {tags.length > 0 && (
            <div className="flex gap-2 mb-4 flex-wrap">
              {tags.map((tag, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-tag-${id}-${idx}`}>
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleUpvote}
              className={hasUpvoted ? 'text-primary' : ''}
              data-testid={`button-upvote-${id}`}
            >
              <ThumbsUp className="w-4 h-4 mr-1" />
              {localUpvotes}
            </Button>
            <Button variant="ghost" size="sm" data-testid={`button-comments-${id}`}>
              <MessageSquare className="w-4 h-4 mr-1" />
              {comments}
            </Button>
            <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
              <Award className="w-4 h-4 text-primary" />
              <span data-testid={`text-merit-${id}`}>{author.meritPoints}</span>
            </div>
          </div>

          {isModerator && (status === 'pending' || status === 'flagged') && (
            <div className="flex gap-2 mt-4 pt-4 border-t border-border">
              <Button
                variant="default"
                size="sm"
                onClick={() => onApprove?.(id)}
                data-testid={`button-approve-${id}`}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Approve
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onReject?.(id)}
                data-testid={`button-reject-${id}`}
              >
                <AlertCircle className="w-4 h-4 mr-1" />
                Reject
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
