import { ChevronLeft } from "lucide-react";

function RadioSettingView({
  title,
  helperText,
  options,
  currentValue,
  onChange,
  onBack,
}) {
  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
        flex-col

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
          flex-shrink-0
          items-center
          gap-3
          px-5
          pb-5
          pt-6

          sm:px-6
          sm:pt-7

          lg:px-6
          lg:pt-8
        "
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="
            flex
            h-8
            w-8
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition-all
            duration-200

            hover:bg-[#e9edf3]
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ChevronLeft
            size={24}
            strokeWidth={2}
          />
        </button>

        <h1
          className="
            min-w-0
            truncate
            text-[20px]
            font-bold
            tracking-[-0.3px]

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            sm:text-[21px]
            lg:text-[22px]
          "
        >
          {title}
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
          px-5
          pb-8

          sm:px-6

          lg:px-6
        "
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {/* =================================================
            HELPER TEXT
        ================================================== */}

        <p
          className="
            mb-8
            max-w-[310px]
            text-[13px]
            leading-5

            text-[#5792f5]

            sm:text-[14px]
          "
        >
          {helperText}
        </p>

        {/* =================================================
            RADIO OPTIONS
        ================================================== */}

        <div className="w-full">
          {options.map((option) => {
            const selected =
              currentValue === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  onChange(option.value)
                }
                className="
                  flex
                  w-full
                  items-center
                  gap-5

                  border-b
                  border-[#bfc3c8]
                  dark:border-[#364150]

                  px-2
                  py-6
                  text-left

                  transition-all
                  duration-200

                  hover:bg-[#f3f6fa]
                  dark:hover:bg-[#202b39]

                  active:bg-[#edf2f8]
                  dark:active:bg-[#263343]

                  sm:py-7
                "
              >
                {/* =================================================
                    CUSTOM RADIO
                ================================================== */}

                <span
                  className={`
                    flex
                    h-5
                    w-5
                    flex-shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border-2

                    transition-colors
                    duration-200

                    ${
                      selected
                        ? "border-[#5792f5]"
                        : "border-[#7d8085] dark:border-[#6e7a8b]"
                    }
                  `}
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

                {/* =================================================
                    LABEL
                ================================================== */}

                <span
                  className="
                    text-[15px]
                    font-semibold

                    text-[#555555]
                    dark:text-[#d1d7e0]

                    transition-colors
                    duration-300

                    sm:text-[16px]
                  "
                >
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default RadioSettingView;