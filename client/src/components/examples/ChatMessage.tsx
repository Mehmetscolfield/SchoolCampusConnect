import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="bg-background p-8 space-y-4">
      <ChatMessage
        id="1"
        content="Hey! Did you finish the chemistry homework?"
        author="Emma Wilson"
        timestamp="2:30 PM"
        isSent={false}
      />
      <ChatMessage
        id="2"
        content="Yes! It was pretty challenging. Do you need help with any questions?"
        author="You"
        timestamp="2:31 PM"
        isSent={true}
      />
      <ChatMessage
        id="3"
        content="That would be great! I'm stuck on question 5 about molecular bonds."
        author="Emma Wilson"
        timestamp="2:32 PM"
        isSent={false}
      />
    </div>
  );
}
