import StreakWidget from '../StreakWidget';

export default function StreakWidgetExample() {
  return (
    <div className="bg-background p-8">
      <StreakWidget currentStreak={7} longestStreak={14} />
    </div>
  );
}
