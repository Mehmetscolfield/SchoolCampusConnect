import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
  postCount: number;
  color: string;
}

export default function CategoryCard({ icon: Icon, name, description, postCount, color }: CategoryCardProps) {
  return (
    <Card className="p-6 hover-elevate cursor-pointer" data-testid={`card-category-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-1" data-testid="text-category-name">{name}</h3>
          <p className="text-sm text-muted-foreground mb-3" data-testid="text-category-description">{description}</p>
          <Badge variant="secondary" className="text-xs" data-testid="badge-post-count">
            {postCount} posts
          </Badge>
        </div>
      </div>
    </Card>
  );
}
