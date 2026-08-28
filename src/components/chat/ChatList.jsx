import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import ChatListHeader from "./ChatListHeader";
import ChatSearch from "./ChatSearch";
import ChatFilters from "./ChatFilters";
import ChatSection from "./ChatSection";

function ChatList({
  chats,
  activeChat,
  onSelectChat,
  focusSearch,
}) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState("All");

  /*
   * =====================================================
   * SEARCH INPUT REF
   * =====================================================
   */

  const searchInputRef = useRef(null);

  /*
   * =====================================================
   * FOCUS SEARCH FROM CHAT HEADER
   * =====================================================
   */

  useEffect(() => {
    if (!focusSearch) {
      return;
    }

    requestAnimationFrame(() => {
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    });
  }, [focusSearch]);

  /*
   * =====================================================
   * FILTER CHATS
   * =====================================================
   */

  const filteredChats = useMemo(() => {
    let result = [...chats];

    /*
     * SEARCH
     */

    if (search.trim()) {
      const query =
        search.toLowerCase();

      result = result.filter(
        (chat) =>
          chat.name
            .toLowerCase()
            .includes(query) ||
          chat.message
            .toLowerCase()
            .includes(query)
      );
    }

    /*
     * FILTERS
     */

    switch (activeFilter) {
      case "Read":
        result = result.filter(
          (chat) => chat.unread === 0
        );
        break;

      case "Unread":
        result = result.filter(
          (chat) => chat.unread > 0
        );
        break;

      case "Archived":
        result = result.filter(
          (chat) => chat.archived
        );
        break;

      default:
        result = result.filter(
          (chat) => !chat.archived
        );
        break;
    }

    return result;
  }, [
    chats,
    search,
    activeFilter,
  ]);

  /*
   * =====================================================
   * PINNED / ALL CHATS
   * =====================================================
   */

  const pinnedChats =
    filteredChats.filter(
      (chat) => chat.pinned
    );

  const allChats =
    filteredChats.filter(
      (chat) => !chat.pinned
    );

  /*
   * =====================================================
   * RENDER
   * =====================================================
   */

  return (
    <aside
      className="
        flex
        h-full
        min-h-0
        w-full
        min-w-0
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#151a21]

        px-4
        py-5

        min-[375px]:px-5
        min-[375px]:py-6

        sm:px-6
        sm:py-6

        md:w-[300px]
        md:flex-shrink-0
        md:px-5
        md:py-6

        lg:w-[320px]

        xl:w-[340px]

        2xl:w-[360px]

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          HEADER
      ================================================== */}

      <ChatListHeader />

      {/* =================================================
          SEARCH + FILTERS
      ================================================== */}

      <div
        className="
          mt-6

          min-[375px]:mt-7

          sm:mt-8
        "
      >
        <ChatSearch
          search={search}
          setSearch={setSearch}
          inputRef={searchInputRef}
        />

        <ChatFilters
          activeFilter={activeFilter}
          setActiveFilter={
            setActiveFilter
          }
        />
      </div>

      {/* =================================================
          SCROLLABLE CHAT AREA
      ================================================== */}

      <div
        className="
          mt-2
          min-h-0
          flex-1
          overflow-y-auto
          overflow-x-hidden
          pr-1
          chat-list-scrollbar
        "
      >
        {/* PINNED */}

        <ChatSection
          title="Pinned"
          chats={pinnedChats}
          activeChat={activeChat}
          onSelectChat={onSelectChat}
        />

        {/* ALL CHATS */}

        <ChatSection
          title="All Chats"
          chats={allChats}
          activeChat={activeChat}
          onSelectChat={onSelectChat}
        />

        {/* NO RESULTS */}

        {!filteredChats.length && (
          <div
            className="
              flex
              min-h-[200px]
              items-center
              justify-center
              px-4
              text-center
            "
          >
            <p
              className="
                text-sm
                font-medium
                text-[#858991]
                dark:text-[#9ca4b2]
              "
            >
              No chats found
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

export default ChatList;