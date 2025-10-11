import RewardCard from '../RewardCard';

export default function RewardCardExample() {
  return (
    <div className="bg-background p-8 space-y-4">
      <RewardCard
        id="1"
        title="Custom Profile Banner"
        description="Unlock the ability to set a custom banner on your profile"
        cost={200}
        type="digital"
        available={true}
        userPoints={245}
      />
      <RewardCard
        id="2"
        title="School Merchandise Voucher"
        description="$10 voucher for school merchandise store"
        cost={500}
        type="real"
        available={true}
        userPoints={245}
      />
      <RewardCard
        id="3"
        title="Priority Seat at Events"
        description="Get priority seating at school events for one semester"
        cost={1000}
        type="real"
        available={false}
        userPoints={245}
      />
    </div>
  );
}
