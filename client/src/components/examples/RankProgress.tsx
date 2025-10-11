import RankProgress from '../RankProgress';

export default function RankProgressExample() {
  return (
    <div className="bg-background p-8">
      <RankProgress
        currentRank="Bronze Scholar"
        currentPoints={245}
        nextRank="Silver Scholar"
        nextRankPoints={500}
      />
    </div>
  );
}
