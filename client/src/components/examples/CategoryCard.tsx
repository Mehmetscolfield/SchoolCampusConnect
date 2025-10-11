import CategoryCard from '../CategoryCard';
import { BookOpen, Trophy, Lightbulb } from 'lucide-react';

export default function CategoryCardExample() {
  return (
    <div className="bg-background p-8 space-y-4">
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
    </div>
  );
}
