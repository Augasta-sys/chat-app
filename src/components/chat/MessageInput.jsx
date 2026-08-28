import { useRef, useState } from "react";

import {
  Link,
  Send,
  Smile,
  X,
} from "lucide-react";

const emojis = [
  "😀",
  "😃",
  "😄",
  "😁",
  "😆",
  "😅",
  "😂",
  "🤣",
  "😊",
  "😇",
  "🙂",
  "🙃",
  "😉",
  "😌",
  "😍",
  "🥰",
  "😘",
  "😎",
  "🤩",
  "🤔",
  "😴",
  "😭",
  "😡",
  "🥳",
  "👍",
  "👏",
  "🙏",
  "❤️",
  "🔥",
  "🎉",
  "💯",
  "✨",
];

function MessageInput({ onSend }) {
  const [message, setMessage] =
    useState("");

  const [showEmojiPicker, setShowEmojiPicker] =
    useState(false);

  const [attachment, setAttachment] =
    useState(null);

  const fileInputRef = useRef(null);

  /* =====================================================
     SEND MESSAGE
  ====================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedMessage =
      message.trim();

    if (
      !trimmedMessage &&
      !attachment
    ) {
      return;
    }

    /* Attachment */

    if (attachment) {
      onSend(
        `📎 ${attachment.name}`,
        attachment
      );

      setAttachment(null);
    }

    /* Text */

    if (trimmedMessage) {
      onSend(trimmedMessage);
    }

    setMessage("");
    setShowEmojiPicker(false);
  };

  /* =====================================================
     ENTER TO SEND
  ====================================================== */

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  /* =====================================================
     FILE PICKER
  ====================================================== */

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    setAttachment(file);

    /*
     * Allows selecting the same file
     * again.
     */
    event.target.value = "";
  };

  /* =====================================================
     EMOJI
  ====================================================== */

  const handleEmojiClick = (emoji) => {
    setMessage(
      (previous) =>
        `${previous}${emoji}`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        relative
        flex
        min-h-[76px]
        flex-shrink-0
        items-center
        gap-2

        border-t
        border-[#dce1e8]
        bg-[#f8faff]

        dark:border-[#2b3543]
        dark:bg-[#18202a]

        px-3
        py-3

        min-[375px]:gap-3
        min-[375px]:px-4

        sm:min-h-[88px]
        sm:px-5

        md:px-6

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          HIDDEN FILE INPUT
      ================================================== */}

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* =================================================
          EMOJI PICKER
      ================================================== */}

      {showEmojiPicker && (
        <div
          className="
            absolute
            bottom-[82px]
            left-3
            z-50
            w-[280px]
            rounded-2xl

            border
            border-[#e0e4ea]
            bg-white

            dark:border-[#303b49]
            dark:bg-[#202a36]

            p-3
            shadow-xl

            sm:left-5
            sm:w-[320px]

            transition-colors
            duration-300
          "
        >
          <div
            className="
              grid
              max-h-[230px]
              grid-cols-7
              gap-1
              overflow-y-auto
              emoji-scrollbar
            "
          >
            {emojis.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() =>
                  handleEmojiClick(
                    emoji
                  )
                }
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-lg
                  text-[21px]

                  transition

                  hover:bg-[#eaf2ff]
                  dark:hover:bg-white/10

                  active:scale-90
                "
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =================================================
          INPUT WRAPPER
      ================================================== */}

      <div
        className="
          flex
          min-w-0
          flex-1
          flex-col
          rounded-[12px]

          bg-[#e8f1ff]
          dark:bg-[#222d3a]

          transition-colors
          duration-300
        "
      >
        {/* =================================================
            ATTACHMENT PREVIEW
        ================================================== */}

        {attachment && (
          <div
            className="
              flex
              items-center
              gap-2
              px-3
              pt-2
            "
          >
            <div
              className="
                flex
                min-w-0
                flex-1
                items-center
                gap-2
                rounded-lg

                bg-white
                dark:bg-[#2c3745]

                px-3
                py-2

                transition-colors
                duration-300
              "
            >
              <Link
                size={17}
                className="
                  flex-shrink-0
                  text-[#5792f5]
                "
              />

              <span
                className="
                  min-w-0
                  flex-1
                  truncate
                  text-xs
                  font-medium

                  text-[#555a62]
                  dark:text-[#d0d6df]
                "
              >
                {attachment.name}
              </span>

              <button
                type="button"
                onClick={() =>
                  setAttachment(null)
                }
                aria-label="Remove attachment"
                className="
                  flex
                  h-6
                  w-6
                  flex-shrink-0
                  items-center
                  justify-center
                  rounded-full

                  text-[#777b82]
                  dark:text-[#aeb7c4]

                  hover:bg-[#eef2f7]
                  dark:hover:bg-white/10

                  hover:text-red-500
                "
              >
                <X size={15} />
              </button>
            </div>
          </div>
        )}

        {/* =================================================
            INPUT ROW
        ================================================== */}

        <div
          className="
            flex
            min-w-0
            items-center
            px-2
          "
        >
          {/* =================================================
              ATTACH FILE
          ================================================== */}

          <button
            type="button"
            onClick={handleFileClick}
            aria-label="Attach file"
            title="Attach file"
            className="
              flex
              h-10
              w-9
              flex-shrink-0
              items-center
              justify-center
              rounded-full

              text-[#5792f5]

              transition

              hover:bg-white
              dark:hover:bg-white/10

              hover:scale-105
              active:scale-90
            "
          >
            <Link
              size={22}
              strokeWidth={1.8}
            />
          </button>

          {/* =================================================
              TEXT INPUT
          ================================================== */}

          <input
            type="text"
            value={message}
            onChange={(event) =>
              setMessage(
                event.target.value
              )
            }
            onKeyDown={handleKeyDown}
            placeholder="Write a message ..."
            className="
              min-w-0
              flex-1
              bg-transparent
              px-2

              text-[14px]
              font-medium

              text-[#333840]
              dark:text-[#e5e9ef]

              outline-none

              placeholder:text-[#5792f5]
              dark:placeholder:text-[#79a8ff]

              sm:text-[15px]
            "
          />

          {/* =================================================
              EMOJI BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() =>
              setShowEmojiPicker(
                (previous) =>
                  !previous
              )
            }
            aria-label="Open emoji picker"
            title="Emoji"
            className={`
              flex
              h-10
              w-9
              flex-shrink-0
              items-center
              justify-center
              rounded-full

              transition

              hover:bg-white
              dark:hover:bg-white/10

              hover:scale-105
              active:scale-90

              ${
                showEmojiPicker
                  ? "bg-white text-[#5792f5] dark:bg-white/10 dark:text-[#79a8ff]"
                  : "text-[#5792f5] dark:text-[#79a8ff]"
              }
            `}
          >
            <Smile
              size={22}
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>

      {/* =================================================
          SEND BUTTON
      ================================================== */}

      <button
        type="submit"
        aria-label="Send message"
        title="Send message"
        className="
          flex
          h-[44px]
          w-[44px]
          flex-shrink-0
          items-center
          justify-center
          rounded-[12px]

          bg-[#5792f5]
          text-white

          shadow-sm

          transition-all
          duration-200

          min-[375px]:h-[46px]
          min-[375px]:w-[46px]

          sm:h-[48px]
          sm:w-[48px]

          hover:bg-[#4784eb]
          hover:shadow-md
          active:scale-95
        "
      >
        <Send
          size={20}
          strokeWidth={1.8}
          className="-rotate-12"
        />
      </button>
    </form>
  );
}

export default MessageInput;