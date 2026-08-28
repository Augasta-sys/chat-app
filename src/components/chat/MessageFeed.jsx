import MessageBubble from "./MessageBubble";
import ImageMessage from "./ImageMessage";
import FileMessage from "./FileMessage";

function MessageFeed({ messages }) {
  return (
    <div
      className="
        w-full
        min-w-0
        px-4
        py-6

        sm:px-5

        md:px-6

        lg:px-8

        xl:px-10
      "
    >
      <div
        className="
          mx-auto
          flex
          w-full
          max-w-[1100px]
          flex-col
          gap-4
        "
      >
        {messages.map((message, index) => (
          <div key={message.id}>
            {/* =================================================
                TODAY DIVIDER
            ================================================== */}

            {index === 1 && (
              <div
                className="
                  my-6
                  flex
                  items-center
                  gap-4

                  sm:my-8
                  sm:gap-6
                "
              >
                {/* LEFT LINE */}

                <div
                  className="
                    h-px
                    flex-1
                    bg-[#d8dee8]
                    dark:bg-[#303b49]

                    transition-colors
                    duration-300
                  "
                />

                {/* TODAY */}

                <span
                  className="
                    flex-shrink-0
                    text-[12px]
                    font-medium

                    text-[#70757d]
                    dark:text-[#9da7b5]

                    sm:text-[13px]

                    transition-colors
                    duration-300
                  "
                >
                  Today
                </span>

                {/* RIGHT LINE */}

                <div
                  className="
                    h-px
                    flex-1
                    bg-[#d8dee8]
                    dark:bg-[#303b49]

                    transition-colors
                    duration-300
                  "
                />
              </div>
            )}

            {/* =================================================
                MESSAGE TYPES
            ================================================== */}

            {message.type === "sent" ||
            message.type === "received" ? (
              <MessageBubble
                message={message}
              />
            ) : message.type === "image" ? (
              <ImageMessage
                message={message}
              />
            ) : message.type === "file" ? (
              <FileMessage
                message={message}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageFeed;