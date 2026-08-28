import { ChevronDown } from "lucide-react";

function ChatListItem({
  chat,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        relative
        flex
        min-h-[82px]
        w-full
        items-center
        rounded-[15px]
        px-4
        py-3
        text-left
        transition-all
        duration-300

        ${
          active
            ? "bg-[#5792f5] text-white"
            : `
              bg-white
              text-[#111111]

              hover:bg-[#edf4ff]
              hover:shadow-sm

              dark:bg-[#202833]
              dark:text-white
              dark:hover:bg-[#273241]
            `
        }
      `}
    >
      {/* =================================================
          AVATAR
      ================================================== */}

      <div
        className="
          relative
          mr-4
          h-[48px]
          w-[48px]
          flex-shrink-0
        "
      >
        {chat.avatar ? (
          <img
            src={chat.avatar}
            alt={chat.name}
            className="
              h-full
              w-full
              rounded-full
              object-cover
            "
          />
        ) : (
          <div
            className="
              flex
              h-full
              w-full
              items-center
              justify-center
              rounded-full
              bg-[#5792f5]
              text-[16px]
              font-bold
              text-white
            "
          >
            {chat.name
              ?.charAt(0)
              ?.toUpperCase()}
          </div>
        )}

        {/* Online indicator */}

        {chat.online && (
          <span
            className={`
              absolute
              bottom-0
              right-0
              h-[10px]
              w-[10px]
              rounded-full
              border-2

              ${
                active
                  ? "border-[#5792f5]"
                  : `
                    border-white
                    dark:border-[#202833]
                  `
              }

              bg-[#63d45d]
            `}
          />
        )}
      </div>

      {/* =================================================
          CONTENT
      ================================================== */}

      <div className="min-w-0 flex-1">
        {/* NAME + TIME */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-2
          "
        >
          <h3
            className={`
              min-w-0
              truncate
              text-[16px]
              font-bold

              ${
                active
                  ? "text-white"
                  : `
                    text-[#111111]
                    dark:text-white
                  `
              }
            `}
          >
            {chat.name}
          </h3>

          <span
            className={`
              flex-shrink-0
              text-[12px]
              font-medium

              ${
                active
                  ? "text-white"
                  : `
                    text-[#6d7178]
                    dark:text-[#9da6b5]
                  `
              }
            `}
          >
            {chat.time}
          </span>
        </div>

        {/* MESSAGE + UNREAD */}

        <div
          className="
            mt-1
            flex
            items-center
            gap-2
          "
        >
          <p
            className={`
              min-w-0
              flex-1
              truncate
              text-[13px]
              font-medium

              ${
                active
                  ? "text-white/90"
                  : `
                    text-[#777b82]
                    dark:text-[#9da6b5]
                  `
              }
            `}
          >
            {chat.message}
          </p>

          {/* Unread badge */}

          {chat.unread > 0 && (
            <span
              className={`
                flex
                h-[17px]
                min-w-[17px]
                flex-shrink-0
                items-center
                justify-center
                rounded-full
                px-1
                text-[10px]
                font-bold

                ${
                  active
                    ? "bg-white text-[#5792f5]"
                    : "bg-[#5792f5] text-white"
                }
              `}
            >
              {chat.unread}
            </span>
          )}
        </div>
      </div>

      {/* =================================================
          HOVER CHEVRON
      ================================================== */}

      <ChevronDown
        size={18}
        strokeWidth={2}
        className={`
          absolute
          right-3
          bottom-2
          opacity-0
          transition-opacity
          duration-200
          group-hover:opacity-100

          ${
            active
              ? "text-white"
              : `
                text-[#666b72]
                dark:text-[#aab2bf]
              `
          }
        `}
      />
    </button>
  );
}

export default ChatListItem;