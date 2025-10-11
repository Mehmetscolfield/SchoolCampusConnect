import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatMessage from "@/components/ChatMessage";
import { Hash, Send, Users } from "lucide-react";
import { useState } from "react";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: "1", content: "Hey everyone! Ready for the exam tomorrow?", author: "Emma Wilson", timestamp: "2:30 PM", isSent: false },
    { id: "2", content: "Yes! Been studying all week. Good luck to everyone!", author: "You", timestamp: "2:31 PM", isSent: true },
  ]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        content: message,
        author: "You",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSent: true
      };
      setMessages([...messages, newMessage]);
      setMessage("");
      console.log('Message sent:', newMessage.content);
    }
  };

  const channels = [
    { id: 1, name: "study-corner", unread: 3, active: true },
    { id: 2, name: "sports-team", unread: 0, active: false },
    { id: 3, name: "announcements", unread: 1, active: false },
    { id: 4, name: "project-help", unread: 0, active: false },
  ];

  return (
    <div className="flex-1 flex h-screen overflow-hidden">
      <Card className="w-64 border-r border-border rounded-none">
        <div className="p-4 border-b border-border">
          <h2 className="font-semibold text-foreground flex items-center gap-2">
            <Hash className="w-4 h-4" />
            Channels
          </h2>
        </div>
        <ScrollArea className="h-[calc(100vh-5rem)]">
          <div className="p-2 space-y-1">
            {channels.map(channel => (
              <div
                key={channel.id}
                className={`flex items-center justify-between p-2 rounded-md cursor-pointer hover-elevate ${
                  channel.active ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
                }`}
                data-testid={`channel-${channel.name}`}
              >
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  <span className="text-sm">{channel.name}</span>
                </div>
                {channel.unread > 0 && (
                  <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {channel.unread}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </Card>

      <div className="flex-1 flex flex-col">
        <div className="p-4 border-b border-border bg-background">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-muted-foreground" />
              <h2 className="font-semibold text-foreground">study-corner</h2>
            </div>
            <Button variant="ghost" size="icon" data-testid="button-channel-info">
              <Users className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-4 max-w-4xl">
            {messages.map(msg => (
              <ChatMessage key={msg.id} {...msg} />
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border bg-background">
          <div className="flex gap-2 max-w-4xl">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              data-testid="input-message"
            />
            <Button onClick={handleSend} data-testid="button-send">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
