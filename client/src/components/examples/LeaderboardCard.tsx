import LeaderboardCard from '../LeaderboardCard';

export default function LeaderboardCardExample() {
  const entries = [
    { rank: 1, name: "Emma Wilson", category: "Overall", points: 1250, trend: 'up' as const },
    { rank: 2, name: "David Park", category: "Overall", points: 980, trend: 'up' as const },
    { rank: 3, name: "Sophie Martinez", category: "Overall", points: 875 },
    { rank: 4, name: "James Lee", category: "Overall", points: 720 },
    { rank: 5, name: "Olivia Brown", category: "Overall", points: 650 },
  ];

  return (
    <div className="bg-background p-8">
      <LeaderboardCard
        title="Top Contributors"
        period="monthly"
        entries={entries}
        timeRemaining="12d 5h"
      />
    </div>
  );
}
