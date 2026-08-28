import {
  ChevronDown,
  ChevronLeft,
  Phone,
  Search,
  Video,
} from "lucide-react";

function ChatHeader({
  chat,
  onBack,
  onStartAudioCall,
  onStartVideoCall,
  onOpenContactInfo,
  onOpenSearch,
}) {
  if (!chat) {
    return null;
  }

  return (
    <header
      className="
        flex
        h-[76px]
        w-full
        min-w-0
        flex-shrink-0
        items-center
        justify-between
        gap-2
        overflow-hidden

        border-b
        border-[#e1e4e9]
        bg-[#f9fbff]

        dark:border-[#2b3543]
        dark:bg-[#18202a]

        px-3

        min-[375px]:px-4

        sm:h-[82px]
        sm:px-5

        md:h-[84px]
        md:px-4

        lg:h-[88px]
        lg:px-6

        xl:px-7

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          LEFT SIDE - PROFILE
      ================================================== */}

      <button
        type="button"
        onClick={() =>
          onOpenContactInfo?.()
        }
        aria-label={`Open contact info for ${chat.name}`}
        className="
          flex
          min-w-0
          max-w-[55%]
          items-center
          gap-2
          rounded-xl
          px-1
          py-1
          text-left
          transition-all
          duration-200

          hover:bg-[#eaf2ff]

          dark:hover:bg-white/10

          active:scale-[0.98]

          sm:max-w-[60%]
          sm:gap-3
          sm:px-2
        "
      >
        {/* MOBILE BACK */}

        <span
          role="button"
          tabIndex={0}
          aria-label="Back to chats"
          onClick={(event) => {
            event.stopPropagation();
            onBack?.();
          }}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" ||
              event.key === " "
            ) {
              event.preventDefault();
              event.stopPropagation();
              onBack?.();
            }
          }}
          className="
            flex
            h-8
            w-8
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#50555c]
            dark:text-[#c1c8d3]

            transition

            hover:bg-[#eaf2ff]
            hover:text-[#5792f5]

            dark:hover:bg-white/10
            dark:hover:text-[#79a8ff]

            md:hidden
          "
        >
          <ChevronLeft
            size={23}
            strokeWidth={2}
          />
        </span>

        {/* AVATAR */}

        <span
          className="
            relative
            h-10
            w-10
            flex-shrink-0

            sm:h-[46px]
            sm:w-[46px]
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
            <span
              className="
                flex
                h-full
                w-full
                items-center
                justify-center
                rounded-full
                bg-[#5792f5]
                text-sm
                font-bold
                text-white
              "
            >
              {chat.name
                ?.charAt(0)
                ?.toUpperCase()}
            </span>
          )}

          {chat.online && (
            <span
              className="
                absolute
                bottom-0
                right-0
                h-[9px]
                w-[9px]
                rounded-full
                border-2
                border-[#f9fbff]
                bg-[#63d45d]

                dark:border-[#18202a]

                sm:h-[10px]
                sm:w-[10px]
              "
            />
          )}
        </span>

        {/* NAME + STATUS */}

        <span className="min-w-0">
          <span
            className="
              block
              truncate
              text-[14px]
              font-bold

              text-[#111111]
              dark:text-white

              sm:text-[16px]
            "
          >
            {chat.name}
          </span>

          <span
            className="
              mt-0.5
              block
              truncate
              text-[11px]
              font-medium

              text-[#777b82]
              dark:text-[#9da6b5]

              sm:text-[13px]
            "
          >
            {chat.online
              ? "Online"
              : "Offline"}
          </span>
        </span>
      </button>

      {/* =================================================
          HEADER ACTIONS
      ================================================== */}

      <div
        className="
          flex
          flex-shrink-0
          items-center
          gap-0

          sm:gap-1
          md:gap-2
        "
      >
        {/* VIDEO */}

        <button
          type="button"
          aria-label={`Video call ${chat.name}`}
          title={`Video call ${chat.name}`}
          onClick={() =>
            onStartVideoCall?.(chat)
          }
          className="
            flex
            h-8
            w-8
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#4f5359]
            dark:text-[#c1c8d3]

            transition-all
            duration-200

            hover:bg-[#eaf2ff]
            hover:text-[#5792f5]

            dark:hover:bg-white/10
            dark:hover:text-[#79a8ff]

            active:scale-90

            sm:h-9
            sm:w-9

            lg:h-10
            lg:w-10
          "
        >
          <Video
            size={18}
            strokeWidth={1.8}
            className="sm:h-5 sm:w-5"
          />
        </button>

        {/* AUDIO */}

        <button
          type="button"
          aria-label={`Audio call ${chat.name}`}
          title={`Audio call ${chat.name}`}
          onClick={() =>
            onStartAudioCall?.(chat)
          }
          className="
            flex
            h-8
            w-8
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#4f5359]
            dark:text-[#c1c8d3]

            transition-all
            duration-200

            hover:bg-[#eaf2ff]
            hover:text-[#5792f5]

            dark:hover:bg-white/10
            dark:hover:text-[#79a8ff]

            active:scale-90

            sm:h-9
            sm:w-9

            lg:h-10
            lg:w-10
          "
        >
          <Phone
            size={18}
            strokeWidth={1.8}
            className="sm:h-5 sm:w-5"
          />
        </button>

        {/* SEARCH */}

        <button
          type="button"
          aria-label="Search conversation"
          title="Search conversations"
          onClick={() =>
            onOpenSearch?.()
          }
          className="
            flex
            h-8
            w-8
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#4f5359]
            dark:text-[#c1c8d3]

            transition-all
            duration-200

            hover:bg-[#eaf2ff]
            hover:text-[#5792f5]

            dark:hover:bg-white/10
            dark:hover:text-[#79a8ff]

            active:scale-90

            sm:h-9
            sm:w-9

            lg:h-10
            lg:w-10
          "
        >
          <Search
            size={18}
            strokeWidth={1.8}
            className="sm:h-5 sm:w-5"
          />
        </button>

        {/* DIVIDER */}

        <div
          className="
            mx-1
            hidden
            h-10
            w-px

            bg-[#d6dae1]
            dark:bg-[#354150]

            sm:block
            md:mx-2
          "
        />

        {/* CONTACT INFO */}

        <button
          type="button"
          aria-label="Open contact info"
          title="Contact info"
          onClick={() =>
            onOpenContactInfo?.()
          }
          className="
            flex
            h-8
            w-8
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#4f5359]
            dark:text-[#c1c8d3]

            transition-all
            duration-200

            hover:bg-[#eaf2ff]
            hover:text-[#5792f5]

            dark:hover:bg-white/10
            dark:hover:text-[#79a8ff]

            active:scale-90

            sm:h-9
            sm:w-9

            lg:h-10
            lg:w-10
          "
        >
          <ChevronDown
            size={20}
            strokeWidth={1.8}
          />
        </button>
      </div>
    </header>
  );
}

export default ChatHeader;