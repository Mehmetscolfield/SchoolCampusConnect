import BadgeDisplay from '../BadgeDisplay';
import { Flame, Award, Users, Zap } from 'lucide-react';

export default function BadgeDisplayExample() {
  return (
    <div className="bg-background p-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <BadgeDisplay
          icon={Flame}
          name="Streak Master"
          description="7 day login streak"
          earned={true}
        />
        <BadgeDisplay
          icon={Award}
          name="Top Contributor"
          description="50 approved posts"
          earned={true}
        />
        <BadgeDisplay
          icon={Users}
          name="Helpful Hero"
          description="25 solutions marked"
          earned={false}
        />
        <BadgeDisplay
          icon={Zap}
          name="Quick Responder"
          description="First to answer 10x"
          earned={false}
        />
      </div>
    </div>
  );
}
