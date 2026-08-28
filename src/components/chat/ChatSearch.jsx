import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

function ChatSearch({
  search,
  setSearch,
  inputRef,
}) {
  return (
    <div
      className="
        flex
        h-[50px]
        w-full
        items-center
        rounded-[16px]

        bg-[#eaf2ff]
        dark:bg-[#202a38]

        px-4

        transition-colors
        duration-300
      "
    >
      {/* SEARCH ICON */}

      <Search
        size={23}
        strokeWidth={1.8}
        className="
          flex-shrink-0
          text-[#5792f5]
        "
      />

      {/* SEARCH INPUT */}

      <input
        ref={inputRef}
        type="text"
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
        placeholder="Search"
        className="
          min-w-0
          flex-1
          bg-transparent
          px-3

          text-[15px]
          font-medium

          text-[#303846]
          dark:text-white

          outline-none

          placeholder:text-[#5792f5]
          dark:placeholder:text-[#79a8ff]
        "
      />

      {/* FILTER BUTTON */}

      <button
        type="button"
        aria-label="Filter chats"
        className="
          flex
          h-8
          w-8
          flex-shrink-0
          items-center
          justify-center
          rounded-full

          text-[#555b63]
          dark:text-[#aab2bf]

          transition

          hover:bg-white
          hover:text-[#5792f5]

          dark:hover:bg-white/10
          dark:hover:text-[#5792f5]
        "
      >
        <SlidersHorizontal
          size={20}
          strokeWidth={1.8}
        />
      </button>
    </div>
  );
}

export default ChatSearch;