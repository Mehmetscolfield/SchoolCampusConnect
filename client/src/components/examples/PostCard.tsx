import PostCard from '../PostCard';

export default function PostCardExample() {
  return (
    <div className="space-y-4 bg-background p-8">
      <PostCard
        id="1"
        title="How to prepare for the upcoming physics exam?"
        content="I'm struggling with electromagnetic induction and need some study tips. Has anyone found good resources or practice problems? Would appreciate any help!"
        author={{
          name: "Sarah Chen",
          role: "Student",
          meritPoints: 245
        }}
        category="Study Corner"
        status="approved"
        upvotes={12}
        comments={8}
        createdAt="2 hours ago"
        tags={["Physics", "Exams", "Study Tips"]}
      />
      
      <PostCard
        id="2"
        title="Basketball team tryouts next week!"
        content="Hey everyone! The basketball team is having tryouts next Monday after school. All skill levels welcome. Don't forget to bring your sports uniform and water bottle."
        author={{
          name: "Mike Johnson",
          role: "Teacher",
          meritPoints: 890
        }}
        category="Sports"
        status="pending"
        upvotes={5}
        comments={3}
        createdAt="30 minutes ago"
        tags={["Basketball", "Sports", "Announcements"]}
        isModerator={true}
        onApprove={(id) => console.log('Approved post:', id)}
        onReject={(id) => console.log('Rejected post:', id)}
      />

      <PostCard
        id="3"
        title="Inappropriate content detected"
        content="This post has been flagged by the AI moderation system for review."
        author={{
          name: "Alex Kumar",
          role: "Student",
          meritPoints: 120
        }}
        category="Off-Topic"
        status="flagged"
        upvotes={0}
        comments={0}
        createdAt="5 minutes ago"
        isModerator={true}
        onApprove={(id) => console.log('Approved post:', id)}
        onReject={(id) => console.log('Rejected post:', id)}
      />
    </div>
  );
}
