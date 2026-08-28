import ChatHeader from "./ChatHeader";
import MessageFeed from "./MessageFeed";
import MessageInput from "./MessageInput";

function ActiveChat({
  chat,
  messages,
  onBack,
  onSend,
  onStartAudioCall,
  onStartVideoCall,
  onOpenContactInfo,
  onOpenSearch,
}) {
  if (!chat) {
    return null;
  }

  return (
    <section
      className="
        relative
        flex
        h-full
        min-h-0
        min-w-0
        flex-1
        flex-col
        overflow-hidden

        bg-[#eef4fd]
        dark:bg-[#111820]

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          CHAT HEADER
      ================================================== */}

      <ChatHeader
        chat={chat}
        onBack={onBack}
        onStartAudioCall={onStartAudioCall}
        onStartVideoCall={onStartVideoCall}
        onOpenContactInfo={onOpenContactInfo}
        onOpenSearch={onOpenSearch}
      />

      {/* =================================================
          MESSAGES
      ================================================== */}

      <div
        className="
          min-h-0
          min-w-0
          flex-1
          overflow-y-auto
          overflow-x-hidden
          overscroll-contain
          chat-message-scrollbar

          transition-colors
          duration-300
        "
      >
        <MessageFeed
          messages={messages}
        />
      </div>

      {/* =================================================
          MESSAGE INPUT
      ================================================== */}

      <div
        className="
          flex-shrink-0
        "
      >
        <MessageInput
          onSend={onSend}
        />
      </div>
    </section>
  );
}

export default ActiveChat;