import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface BadgeDisplayProps {
  icon: LucideIcon;
  name: string;
  description: string;
  earned: boolean;
}

export default function BadgeDisplay({ icon: Icon, name, description, earned }: BadgeDisplayProps) {
  return (
    <div
      className={`flex flex-col items-center p-4 rounded-lg border ${
        earned ? 'border-primary/50 bg-primary/5' : 'border-border bg-secondary/30 opacity-50'
      }`}
      data-testid={`badge-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`p-3 rounded-full ${earned ? 'bg-gradient-to-br from-primary to-pink-500' : 'bg-muted'} mb-2`}>
        <Icon className={`w-6 h-6 ${earned ? 'text-white' : 'text-muted-foreground'}`} />
      </div>
      <h4 className="font-semibold text-sm text-center mb-1" data-testid="text-badge-name">{name}</h4>
      <p className="text-xs text-muted-foreground text-center" data-testid="text-badge-description">{description}</p>
      {earned && (
        <Badge variant="outline" className="mt-2 text-xs border-primary text-primary" data-testid="badge-earned">
          Earned
        </Badge>
      )}
    </div>
  );
}
