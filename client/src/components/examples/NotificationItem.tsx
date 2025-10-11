import NotificationItem from '../NotificationItem';

export default function NotificationItemExample() {
  return (
    <div className="bg-background p-8 space-y-2">
      <NotificationItem
        id="1"
        type="merit"
        title="Merit Points Awarded!"
        description="You earned 20 merit points for having your answer marked as a solution"
        timestamp="5 minutes ago"
        read={false}
      />
      <NotificationItem
        id="2"
        type="approved"
        title="Post Approved"
        description="Your post 'Study tips for finals' has been approved by a moderator"
        timestamp="1 hour ago"
        read={false}
      />
      <NotificationItem
        id="3"
        type="comment"
        title="New Comment"
        description="Someone commented on your post about basketball tryouts"
        timestamp="3 hours ago"
        read={true}
        actor="Mike Johnson"
      />
      <NotificationItem
        id="4"
        type="upvote"
        title="Your post received an upvote"
        description="Physics exam preparation tips"
        timestamp="1 day ago"
        read={true}
        actor="Sarah Chen"
      />
    </div>
  );
}
