import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const themeOptions = [
  {
    id: "light",
    label: "Light",
  },
  {
    id: "dark",
    label: "Dark",
  },
  {
    id: "system",
    label: "System Default",
  },
];

function CustomRadio({
  selected,
  onClick,
}) {
  return (
    <span
      role="radio"
      aria-checked={selected}
      tabIndex={-1}
      onClick={onClick}
      className="
        flex
        h-5
        w-5
        shrink-0
        items-center
        justify-center
        rounded-full
        border-2
        transition
        cursor-pointer
      "
      style={{
        borderColor: selected
          ? "#5792f5"
          : "#777c83",
      }}
    >
      {selected && (
        <span
          className="
            h-2.5
            w-2.5
            rounded-full
            bg-[#5792f5]
          "
        />
      )}
    </span>
  );
}

function ThemeModal({
  onClose,
}) {
 const {
  theme,
  setTheme,
} = useTheme();

const [
  selectedTheme,
  setSelectedTheme,
] = useState(theme);

useEffect(() => {
  setSelectedTheme(theme);
}, [theme]);

  const handleApply = () => {
  setTheme(selectedTheme);
  onClose();
};

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/20
        p-4
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-[400px]
          rounded-2xl
          bg-white
          p-6
          shadow-2xl

          dark:bg-[#1d222b]
        "
      >
        {/* TITLE */}

        <h2
          className="
            text-[16px]
            font-semibold
            text-[#4d5157]

            dark:text-white
          "
        >
          Choose Theme
        </h2>

        {/* OPTIONS */}

        <div
          className="
            mt-5
            flex
            flex-col
            gap-2
          "
        >
          {themeOptions.map((option) => {
            const selected =
              selectedTheme === option.id;

            return (
              <div
                key={option.id}
                role="radio"
                aria-checked={selected}
                tabIndex={0}
                onClick={() =>
                  setSelectedTheme(
                    option.id
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();

                    setSelectedTheme(
                      option.id
                    );
                  }
                }}
                className="
                  flex
                  min-h-[44px]
                  w-full
                  cursor-pointer
                  items-center
                  gap-5
                  rounded-lg
                  px-2
                  text-left
                  transition

                  hover:bg-[#f7f9fd]

                  dark:hover:bg-[#292f39]
                "
              >
                <CustomRadio
                  selected={selected}
                  onClick={(event) => {
                    event.stopPropagation();

                    setSelectedTheme(
                      option.id
                    );
                  }}
                />

                <span
                  className="
                    text-[14px]
                    font-medium
                    text-[#55595f]

                    dark:text-[#d8dde5]
                  "
                >
                  {option.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* FOOTER */}

        <div
          className="
            mt-6
            flex
            items-center
            justify-end
            gap-4
          "
        >
          <button
            type="button"
            onClick={onClose}
            className="
              rounded-lg
              px-4
              py-2
              text-[14px]
              font-semibold
              text-[#5792f5]
              transition

              hover:bg-[#eef4fd]

              dark:hover:bg-[#292f39]
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="
              rounded-lg
              bg-[#3567f6]
              px-5
              py-2.5
              text-[14px]
              font-semibold
              text-white
              shadow-md
              transition

              hover:bg-[#2f5ce0]
              active:scale-95
            "
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default ThemeModal;