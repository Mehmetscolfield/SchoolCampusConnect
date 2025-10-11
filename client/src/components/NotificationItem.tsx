import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, MessageSquare, Award, CheckCircle } from "lucide-react";

interface NotificationItemProps {
  id: string;
  type: 'upvote' | 'comment' | 'merit' | 'approved';
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  actor?: string;
}

export default function NotificationItem({ id, type, title, description, timestamp, read, actor }: NotificationItemProps) {
  const getIcon = () => {
    switch (type) {
      case 'upvote':
        return <ThumbsUp className="w-4 h-4" />;
      case 'comment':
        return <MessageSquare className="w-4 h-4" />;
      case 'merit':
        return <Award className="w-4 h-4" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const getColor = () => {
    switch (type) {
      case 'upvote':
        return 'text-primary';
      case 'comment':
        return 'text-blue-500';
      case 'merit':
        return 'text-yellow-500';
      case 'approved':
        return 'text-green-500';
    }
  };

  return (
    <div
      className={`flex gap-3 p-3 rounded-lg hover-elevate ${read ? 'opacity-60' : 'bg-primary/5'}`}
      data-testid={`notification-${id}`}
    >
      <div className={`p-2 rounded-full bg-secondary ${getColor()}`}>
        {getIcon()}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="font-medium text-sm text-foreground" data-testid="text-notification-title">{title}</p>
          {!read && <Badge variant="default" className="text-xs h-5">New</Badge>}
        </div>
        <p className="text-sm text-muted-foreground mb-1" data-testid="text-notification-description">{description}</p>
        <div className="flex items-center gap-2">
          {actor && (
            <>
              <Avatar className="w-4 h-4">
                <AvatarFallback className="text-xs bg-primary/20 text-primary">
                  {actor.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">{actor}</span>
              <span className="text-xs text-muted-foreground">•</span>
            </>
          )}
          <span className="text-xs text-muted-foreground" data-testid="text-notification-time">{timestamp}</span>
        </div>
      </div>
    </div>
  );
}
