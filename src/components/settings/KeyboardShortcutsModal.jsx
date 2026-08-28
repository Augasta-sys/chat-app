import { useState } from "react";

const shortcuts = [
  {
    label: "Mark as unread",
    keys: ["Cmd", "Shift", "U"],
  },
  {
    label: "Mute",
    keys: ["Cmd", "Shift", "M"],
  },
  {
    label: "Archive chat",
    keys: ["Cmd", "Shift", "E"],
  },
  {
    label: "Delete chat",
    keys: ["Cmd", "Shift", "D"],
  },
  {
    label: "Pin chat",
    keys: ["Cmd", "Shift", "P"],
  },
  {
    label: "Search",
    keys: ["Cmd", "F"],
  },
  {
    label: "Search Chat",
    keys: ["Cmd", "Shift", "F"],
  },
  {
    label: "New Chat",
    keys: ["Cmd", "N"],
  },
  {
    label: "Next Chat",
    keys: ["Ctrl", "Tab"],
  },
  {
    label: "Previous Chat",
    keys: ["Ctrl", "Shift", "Tab"],
  },
  {
    label: "New Group",
    keys: ["Cmd", "Shift", "N"],
  },
  {
    label: "Profile & About",
    keys: ["Cmd", "P"],
  },
  {
    label: "Increase speed of voice message",
    keys: ["Shift", "."],
  },
  {
    label: "Decrease speed of voice message",
    keys: ["Shift", ","],
  },
  {
    label: "Settings",
    keys: ["Shift", ","],
  },
  {
    label: "Emoji Panel",
    keys: ["Cmd", "E"],
  },
  {
    label: "Settings",
    keys: ["Cmd", "G"],
  },
  {
    label: "Sticker Panel",
    keys: ["Cmd", "S"],
  },
];

function KeyboardKey({ children }) {
  return (
    <span
      className="
        inline-flex
        h-7
        min-w-[28px]
        shrink-0
        items-center
        justify-center
        rounded

        border
        border-[#c9c9c9]
        dark:border-[#465263]

        bg-[#f7f7f7]
        dark:bg-[#263241]

        px-1.5
        text-[9px]
        font-medium
        leading-none

        text-[#4d4d4d]
        dark:text-[#d5dce6]

        shadow-[0_1px_1px_rgba(0,0,0,0.08)]

        transition-colors
        duration-300

        min-[360px]:min-w-[30px]
        min-[360px]:px-2
        min-[360px]:text-[10px]

        sm:h-8
        sm:min-w-[38px]
        sm:px-2
        sm:text-xs
      "
    >
      {children}
    </span>
  );
}

function KeyboardShortcutsModal({ onClose }) {
  const [search, setSearch] = useState("");

  const filteredShortcuts = shortcuts.filter(
    (shortcut) =>
      shortcut.label
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center
        overflow-y-auto

        bg-black/20
        dark:bg-black/60

        p-2
        backdrop-blur-sm

        transition-colors
        duration-300

        min-[360px]:p-3
        sm:p-5
        md:p-7
        lg:p-8
      "
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >
      {/* =================================================
          MODAL
      ================================================== */}

      <div
        className="
          relative
          flex
          max-h-[96vh]
          w-full
          flex-col
          overflow-hidden
          rounded-xl

          bg-white
          dark:bg-[#18202d]

          p-4
          shadow-2xl

          transition-colors
          duration-300

          min-[360px]:rounded-2xl
          min-[360px]:p-5

          sm:max-w-[620px]
          sm:p-7

          md:max-w-[760px]
          md:p-8

          lg:max-w-4xl
          lg:p-10
        "
        onMouseDown={(event) =>
          event.stopPropagation()
        }
      >
        {/* =================================================
            HEADER
        ================================================== */}

        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            gap-3
          "
        >
          <h2
            className="
              truncate
              text-[14px]
              font-bold

              text-[#42464c]
              dark:text-white

              transition-colors
              duration-300

              min-[360px]:text-[15px]

              sm:text-[16px]
            "
          >
            Keyboard Shortcuts
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="
              shrink-0
              rounded-lg
              px-2
              py-1
              text-[12px]
              font-semibold
              text-[#5792f5]
              transition

              hover:bg-[#eef4fd]
              dark:hover:bg-[#263548]

              sm:hidden
            "
          >
            Close
          </button>
        </div>

        {/* =================================================
            SEARCH
        ================================================== */}

        <div
          className="
            mt-4
            shrink-0

            sm:hidden
          "
        >
          <input
            type="text"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search shortcuts"
            className="
              h-10
              w-full
              rounded-lg

              bg-[#f1f5fb]
              dark:bg-[#263548]

              px-3
              text-[12px]

              text-[#333]
              dark:text-[#e1e6ed]

              outline-none

              placeholder:text-[#9298a1]
              dark:placeholder:text-[#8995a5]

              focus:ring-1
              focus:ring-[#5792f5]

              transition-colors
              duration-300
            "
          />
        </div>

        {/* =================================================
            SHORTCUT LIST
        ================================================== */}

        <div
          className="
            mt-4
            min-h-0
            flex-1
            overflow-y-auto
            overflow-x-hidden
            pr-1

            [scrollbar-width:none]
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden

            sm:mt-6
          "
        >
          <div
            className="
              grid
              grid-cols-1
              gap-x-5
              gap-y-1

              sm:grid-cols-2
              sm:gap-x-7
              md:gap-x-10
              lg:gap-x-14
            "
          >
            {filteredShortcuts.map(
              (shortcut, index) => (
                <div
                  key={`${shortcut.label}-${index}`}
                  className="
                    flex
                    min-h-[42px]
                    w-full
                    min-w-0
                    items-center
                    justify-between
                    gap-2

                    border-b
                    border-[#f0f1f3]
                    dark:border-[#2d3847]

                    py-2

                    transition-colors
                    duration-300

                    sm:border-b-0
                    sm:py-1
                  "
                >
                  {/* LABEL */}

                  <span
                    className="
                      min-w-0
                      flex-1
                      truncate
                      pr-1
                      text-[11px]
                      font-semibold
                      leading-5

                      text-[#505358]
                      dark:text-[#c4ccd7]

                      transition-colors
                      duration-300

                      min-[360px]:text-[12px]

                      sm:text-[13px]
                    "
                  >
                    {shortcut.label}
                  </span>

                  {/* KEYS */}

                  <div
                    className="
                      flex
                      shrink-0
                      items-center
                      justify-end
                      gap-1

                      min-[360px]:gap-1.5

                      sm:gap-2
                    "
                  >
                    {shortcut.keys.map(
                      (key, keyIndex) => (
                        <KeyboardKey
                          key={`${key}-${keyIndex}`}
                        >
                          {key}
                        </KeyboardKey>
                      )
                    )}
                  </div>
                </div>
              )
            )}

            {filteredShortcuts.length === 0 && (
              <p
                className="
                  py-8
                  text-center
                  text-sm

                  text-[#777]
                  dark:text-[#9aa5b4]
                "
              >
                No shortcuts found
              </p>
            )}
          </div>
        </div>

        {/* =================================================
            FOOTER
        ================================================== */}

        <div
          className="
            flex
            shrink-0
            justify-end
            pt-4

            min-[360px]:pt-5

            sm:pt-6
          "
        >
          <button
            type="button"
            onClick={onClose}
            className="
              min-w-[70px]
              rounded-lg
              bg-[#3567f6]
              px-4
              py-2
              text-[12px]
              font-semibold
              text-white
              shadow-md
              transition
              hover:bg-[#2f5ce0]
              active:scale-95

              min-[360px]:min-w-[78px]
              min-[360px]:px-5

              sm:min-w-[84px]
              sm:py-2.5
              sm:text-[14px]
            "
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}

export default KeyboardShortcutsModal;