import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";

const wallpaperColors = [
  {
    id: "default",
    color: "#D9D9D9",
    label: "Default",
  },
  {
    id: "dark-green",
    color: "#102326",
  },
  {
    id: "green",
    color: "#215B45",
  },
  {
    id: "emerald",
    color: "#2B8A61",
  },
  {
    id: "blue",
    color: "#245A78",
  },
  {
    id: "rose",
    color: "#C47F80",
  },
  {
    id: "gray",
    color: "#A99D9D",
  },
  {
    id: "black",
    color: "#17050A",
  },
  {
    id: "olive",
    color: "#405A08",
  },
  {
    id: "pink",
    color: "#B14C7C",
  },
  {
    id: "teal",
    color: "#50A48B",
  },
  {
    id: "orange",
    color: "#D07F4C",
  },
  {
    id: "lavender",
    color: "#B9A9DC",
  },
  {
    id: "dark-green-2",
    color: "#002016",
  },
  {
    id: "dark-pink",
    color: "#D09A9C",
  },
  {
    id: "dark-gray",
    color: "#2D2D2D",
  },
  {
    id: "magenta",
    color: "#A0187D",
  },
  {
    id: "purple",
    color: "#504A82",
  },
  {
    id: "mint",
    color: "#52B98D",
  },
  {
    id: "brown",
    color: "#8C5424",
  },
  {
    id: "indigo",
    color: "#2D2877",
  },
];

function ChatWallpaper({
  selectedColor,
  setSelectedColor,
  onBack,
}) {
  const [isDoodleEnabled, setIsDoodleEnabled] =
    useState(true);

  return (
    <section
      className="
        flex
        h-full
        min-h-0
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#11161d]

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          HEADER
      ================================================== */}

      <header
        className="
          flex
          h-[88px]
          shrink-0
          items-center
          gap-4
          px-5

          sm:px-6
        "
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="
            flex
            h-9
            w-9
            shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition-all
            duration-200

            hover:bg-[#edf1f7]
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ArrowLeft size={22} />
        </button>

        <h1
          className="
            truncate
            text-[18px]
            font-bold

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            sm:text-[20px]
          "
        >
          Set Chat Wallpaper
        </h1>
      </header>

      {/* =================================================
          CONTENT
      ================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          overscroll-contain
          px-4
          pb-16

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          sm:px-6
          sm:pb-16

          lg:px-8
          lg:pb-16
        "
      >
        {/* =================================================
            DOODLE TOGGLE
        ================================================== */}

        <div
          className="
            flex
            min-h-[58px]
            items-center
            justify-between
            gap-4
          "
        >
          <span
            className="
              text-[14px]
              font-semibold

              text-[#555b63]
              dark:text-[#c4ccd7]

              transition-colors
              duration-300

              sm:text-[15px]
            "
          >
            Enable Talk Doodle
          </span>

          <button
            type="button"
            role="checkbox"
            aria-checked={isDoodleEnabled}
            onClick={() =>
              setIsDoodleEnabled(
                (previous) => !previous
              )
            }
            className="
              flex
              h-5
              w-5
              shrink-0
              items-center
              justify-center
              rounded-sm
              border-2
              border-[#5792f5]
              transition
            "
            style={{
              backgroundColor:
                isDoodleEnabled
                  ? "#5792f5"
                  : "transparent",
            }}
          >
            {isDoodleEnabled && (
              <Check
                size={14}
                strokeWidth={3}
                className="text-white"
              />
            )}
          </button>
        </div>

        {/* =================================================
            COLOR PALETTE
        ================================================== */}

        <div
          className="
            grid
            grid-cols-3
            gap-2
            pb-4
            pt-3

            min-[360px]:gap-3

            sm:max-w-[360px]
            sm:gap-3
          "
        >
          {wallpaperColors.map((item) => {
            const isSelected =
              selectedColor === item.color;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSelectedColor(item.color)
                }
                aria-label={
                  item.label ||
                  `Color ${item.id}`
                }
                className="
                  relative
                  aspect-square
                  w-full
                  min-w-0
                  overflow-hidden
                  rounded-lg
                  border
                  border-black/5

                  transition
                  duration-200

                  hover:scale-[1.02]
                  active:scale-[0.97]

                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#5792f5]
                  focus:ring-offset-2
                  dark:focus:ring-offset-[#11161d]
                "
                style={{
                  backgroundColor:
                    item.color,
                }}
              >
                {/* DEFAULT TEXT */}

                {item.id === "default" && (
                  <span
                    className="
                      absolute
                      inset-0
                      flex
                      items-center
                      justify-center
                      text-[13px]
                      font-medium
                      text-black
                    "
                  >
                    Default
                  </span>
                )}

                {/* SELECTED INDICATOR */}

                {isSelected && (
                  <span
                    className="
                      absolute
                      right-2
                      top-2
                      flex
                      h-6
                      w-6
                      items-center
                      justify-center
                      rounded-full
                      bg-white
                      shadow-md
                    "
                  >
                    <Check
                      size={15}
                      strokeWidth={3}
                      className="text-[#5792f5]"
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ChatWallpaper;