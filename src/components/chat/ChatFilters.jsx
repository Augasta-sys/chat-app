const filters = [
  "All",
  "Read",
  "Unread",
  "Archived",
];

function ChatFilters({
  activeFilter,
  setActiveFilter,
}) {
  return (
    <div
      className="
        mt-4
        w-full
        overflow-x-auto
        overscroll-x-contain
        pb-1
        chat-filter-scrollbar
      "
    >
      <div
        className="
          flex
          min-w-max
          items-center
          gap-4

          min-[375px]:gap-5
          sm:gap-6
        "
      >
        {filters.map((filter) => {
          const isActive =
            activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() =>
                setActiveFilter(filter)
              }
              className={`
                relative
                flex-shrink-0
                whitespace-nowrap
                pb-2
                text-[13px]
                font-semibold
                transition-colors
                duration-200

                min-[375px]:text-[14px]

                ${
                  isActive
                    ? "text-[#5792f5]"
                    : `
                      text-[#777c84]
                      hover:text-[#5792f5]

                      dark:text-[#9da6b5]
                      dark:hover:text-[#79a8ff]
                    `
                }
              `}
            >
              {filter}

              {/* Active underline */}
              <span
                className={`
                  absolute
                  bottom-0
                  left-0
                  h-[2px]
                  rounded-full
                  bg-[#5792f5]
                  transition-all
                  duration-200

                  ${
                    isActive
                      ? "w-full opacity-100"
                      : "w-0 opacity-0"
                  }
                `}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ChatFilters;