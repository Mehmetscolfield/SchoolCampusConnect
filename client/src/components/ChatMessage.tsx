import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ChatMessageProps {
  id: string;
  content: string;
  author: string;
  timestamp: string;
  isSent: boolean;
}

export default function ChatMessage({ id, content, author, timestamp, isSent }: ChatMessageProps) {
  return (
    <div className={`flex gap-3 ${isSent ? 'flex-row-reverse' : 'flex-row'}`} data-testid={`message-${id}`}>
      {!isSent && (
        <Avatar className="w-8 h-8">
          <AvatarFallback className="bg-primary/20 text-primary text-xs">
            {author.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`flex flex-col ${isSent ? 'items-end' : 'items-start'} max-w-[70%]`}>
        {!isSent && (
          <span className="text-xs text-muted-foreground mb-1" data-testid={`text-author-${id}`}>{author}</span>
        )}
        <div
          className={`px-4 py-2 rounded-2xl ${
            isSent
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground'
          }`}
          data-testid={`text-content-${id}`}
        >
          {content}
        </div>
        <span className="text-xs text-muted-foreground mt-1" data-testid={`text-time-${id}`}>{timestamp}</span>
      </div>
    </div>
  );
}
