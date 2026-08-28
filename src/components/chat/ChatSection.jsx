import ChatListItem from "./ChatListItem";

function ChatSection({
  title,
  chats,
  activeChat,
  onSelectChat,
}) {
  if (!chats.length) {
    return null;
  }

  return (
    <section className="mt-5">
      <h2
        className="
          mb-4
          text-[16px]
          font-semibold
          text-[#555a62]
          dark:text-[#c0c7d2]
          transition-colors
          duration-300
        "
      >
        {title}
      </h2>

      <div className="space-y-4">
        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            active={
              activeChat?.id === chat.id
            }
            onClick={() =>
              onSelectChat(chat)
            }
          />
        ))}
      </div>
    </section>
  );
}

export default ChatSection;