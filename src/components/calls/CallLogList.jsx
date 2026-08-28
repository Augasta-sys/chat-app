import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  Phone,
  Plus,
  Search,
  X,
} from "lucide-react";

const callHistory = [
  {
    id: 1,
    name: "Pink Panda",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    callTime: "Yesterday, 21:29",
    callType: "outgoing",
    callMode: "audio",
  },
  {
    id: 2,
    name: "Dinesh",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    callTime: "Yesterday, 16:53",
    callType: "missed",
    callMode: "video",
  },
  {
    id: 3,
    name: "Cute Turtle",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    callTime: "Yesterday, 14:20",
    callType: "missed",
    callMode: "audio",
  },
  {
    id: 4,
    name: "Cool spirit",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    callTime: "Yesterday, 12:15",
    callType: "outgoing",
    callMode: "video",
  },
  {
    id: 5,
    name: "strange cat",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    callTime: "Monday, 18:42",
    callType: "outgoing",
    callMode: "audio",
  },
  {
    id: 6,
    name: "Fire Fox",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    callTime: "Monday, 15:30",
    callType: "missed",
    callMode: "video",
  },
];

function CallLogList({
  activeChat,
  onSelectChat,
  onStartAudioCall,
  onStartConversation,
}) {
  const [search, setSearch] = useState("");
  const [showConversation, setShowConversation] =
    useState(false);

  /* =====================================================
     FILTER CALLS
  ====================================================== */

  const filteredCalls = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return callHistory;
    }

    return callHistory.filter((person) =>
      person.name.toLowerCase().includes(query)
    );
  }, [search]);

  /* =====================================================
     SELECT PERSON
  ====================================================== */

  const handleSelectPerson = (person) => {
    setShowConversation(false);
    onSelectChat(person);
  };

  /* =====================================================
     AUDIO CALL
  ====================================================== */

  const handleAudioCall = (event, person) => {
    event.stopPropagation();

    setShowConversation(false);

    onStartAudioCall(person);
  };

  /* =====================================================
     START NEW CONVERSATION
  ====================================================== */

  const handleConversationPerson = (person) => {
    setShowConversation(false);

    onStartConversation(person);
  };

  return (
    <aside
      className="
        relative
        flex
        h-full
        min-h-0
        w-full
        flex-shrink-0
        flex-col
        overflow-hidden

        border-r
        border-[#e1e5eb]
        dark:border-[#2d3745]

        bg-[#f7f9fd]
        dark:bg-[#18202d]

        transition-colors
        duration-300

        md:w-[280px]
        lg:w-[300px]
        xl:w-[320px]
        2xl:w-[340px]
      "
    >
      {/* =================================================
          HEADER
      ================================================== */}

      <header
        className="
          flex
          h-[82px]
          flex-shrink-0
          items-center
          justify-between
          px-5

          sm:px-6
        "
      >
        <h1
          className="
            text-[25px]
            font-extrabold
            tracking-[-0.5px]

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            sm:text-[28px]
          "
        >
          Call Log
        </h1>
      </header>

      {/* =================================================
          SEARCH
      ================================================== */}

      <div
        className="
          flex-shrink-0
          px-5

          sm:px-6
        "
      >
        <div
          className="
            flex
            h-[48px]
            w-full
            items-center
            gap-3
            rounded-2xl

            bg-[#eaf2ff]
            dark:bg-[#202b39]

            px-4

            transition-colors
            duration-300
          "
        >
          <Search
            size={19}
            strokeWidth={2}
            className="
              flex-shrink-0
              text-[#5792f5]
            "
          />

          <input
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

              text-[13px]
              font-medium
              text-[#333333]
              dark:text-[#e4e8ee]

              outline-none

              placeholder:text-[#5792f5]

              transition-colors
              duration-300
            "
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="
                flex
                h-6
                w-6
                items-center
                justify-center
                rounded-full

                text-[#777d86]
                dark:text-[#9da8b7]

                hover:bg-white
                dark:hover:bg-[#303d4e]

                transition
              "
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* =================================================
          START NEW CONVERSATION
      ================================================== */}

      <div
        className="
          flex-shrink-0
          px-5

          sm:px-6
        "
      >
        <button
          type="button"
          onClick={() =>
            setShowConversation(true)
          }
          className="
            flex
            w-full
            items-center
            justify-between

            border-b
            border-[#dfe4eb]
            dark:border-[#2d3745]

            py-5
            text-left

            transition-colors
            duration-300
          "
        >
          <span
            className="
              text-[13px]
              font-semibold
              text-[#5792f5]
            "
          >
            Start new conversation
          </span>

          <Plus
            size={20}
            strokeWidth={1.8}
            className="text-[#5792f5]"
          />
        </button>
      </div>

      {/* =================================================
          CALL HISTORY
      ================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          overflow-x-hidden
          px-4
          pb-6
          pt-4
          chat-list-scrollbar

          sm:px-5
        "
      >
        {filteredCalls.length > 0 ? (
          <div className="flex flex-col gap-2">
            {filteredCalls.map((person) => {
              const isActive =
                activeChat?.id === person.id;

              const isMissed =
                person.callType === "missed";

              return (
                <div
                  key={person.id}
                  className={`
                    flex
                    w-full
                    items-center
                    gap-2
                    rounded-xl
                    border
                    px-3
                    py-3
                    transition-all
                    duration-200

                    ${
                      isActive
                        ? `
                          border-[#5792f5]
                          bg-[#eef5ff]
                          dark:bg-[#243752]
                          shadow-sm
                        `
                        : `
                          border-transparent
                          bg-white
                          dark:bg-[#202b39]

                          hover:border-[#e3e8ef]
                          dark:hover:border-[#3a4656]

                          hover:bg-[#fbfcff]
                          dark:hover:bg-[#263344]
                        `
                    }
                  `}
                >
                  {/* =================================================
                      PERSON / CHAT
                  ================================================== */}

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectPerson(person)
                    }
                    className="
                      flex
                      min-w-0
                      flex-1
                      items-center
                      gap-3
                      text-left
                    "
                  >
                    {/* Avatar */}

                    <img
                      src={person.avatar}
                      alt={person.name}
                      className="
                        h-11
                        w-11
                        flex-shrink-0
                        rounded-full
                        object-cover

                        sm:h-12
                        sm:w-12
                      "
                    />

                    {/* Information */}

                    <div className="min-w-0 flex-1">
                      <p
                        className="
                          truncate
                          text-[13px]
                          font-bold

                          text-[#111111]
                          dark:text-white

                          transition-colors
                          duration-300

                          sm:text-[14px]
                        "
                      >
                        {person.name}
                      </p>

                      <div
                        className="
                          mt-1
                          flex
                          min-w-0
                          items-center
                          gap-1.5
                        "
                      >
                        {isMissed ? (
                          <ArrowDownLeft
                            size={14}
                            strokeWidth={2}
                            className="
                              flex-shrink-0
                              text-[#ef5350]
                            "
                          />
                        ) : (
                          <ArrowUpRight
                            size={14}
                            strokeWidth={2}
                            className="
                              flex-shrink-0
                              text-[#58c957]
                            "
                          />
                        )}

                        <span
                          className="
                            truncate
                            text-[10px]
                            font-medium

                            text-[#777d85]
                            dark:text-[#9da8b7]

                            transition-colors
                            duration-300

                            sm:text-[11px]
                          "
                        >
                          {person.callTime}
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* =================================================
                      AUDIO CALL ONLY
                  ================================================== */}

                  <button
                    type="button"
                    onClick={(event) =>
                      handleAudioCall(
                        event,
                        person
                      )
                    }
                    aria-label={`Audio call ${person.name}`}
                    title={`Audio call ${person.name}`}
                    className="
                      flex
                      h-8
                      w-8
                      flex-shrink-0
                      items-center
                      justify-center
                      rounded-full

                      text-[#59ca55]

                      transition

                      hover:bg-[#eefbea]
                      dark:hover:bg-[#1f3a29]

                      active:scale-90

                      sm:h-9
                      sm:w-9
                    "
                  >
                    <Phone
                      size={18}
                      strokeWidth={1.9}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className="
              flex
              min-h-[180px]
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
                dark:text-[#8d98a8]

                transition-colors
                duration-300
              "
            >
              No calls found
            </p>
          </div>
        )}
      </div>

      {/* =================================================
          START NEW CONVERSATION POPUP
      ================================================== */}

      {showConversation && (
        <div
          className="
            fixed
            inset-0
            z-[200]
            flex
            items-center
            justify-center

            bg-black/20
            dark:bg-black/50

            px-4
            backdrop-blur-sm

            transition-colors
            duration-300
          "
          onClick={() =>
            setShowConversation(false)
          }
        >
          <div
            className="
              flex
              max-h-[80vh]
              w-full
              max-w-[420px]
              flex-col
              overflow-hidden
              rounded-2xl

              bg-white
              dark:bg-[#18202d]

              shadow-2xl

              transition-colors
              duration-300
            "
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            {/* Popup header */}

            <header
              className="
                flex
                flex-shrink-0
                items-center
                justify-between

                border-b
                border-[#e5e8ed]
                dark:border-[#2d3745]

                px-5
                py-4
              "
            >
              <h2
                className="
                  text-[17px]
                  font-bold

                  text-[#111111]
                  dark:text-white

                  transition-colors
                  duration-300
                "
              >
                Start new conversation
              </h2>

              <button
                type="button"
                onClick={() =>
                  setShowConversation(false)
                }
                aria-label="Close"
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full

                  bg-[#f0f2f5]
                  dark:bg-[#263344]

                  text-[#555b63]
                  dark:text-[#b9c3cf]

                  transition

                  hover:bg-[#e5e8ed]
                  dark:hover:bg-[#303d4e]
                "
              >
                <X size={18} />
              </button>
            </header>

            {/* Popup search */}

            <div className="flex-shrink-0 px-5 py-4">
              <div
                className="
                  flex
                  h-[46px]
                  items-center
                  gap-3
                  rounded-xl

                  bg-[#eaf2ff]
                  dark:bg-[#202b39]

                  px-4

                  transition-colors
                  duration-300
                "
              >
                <Search
                  size={18}
                  className="text-[#5792f5]"
                />

                <input
                  type="text"
                  placeholder="Search people"
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    text-sm

                    text-[#333333]
                    dark:text-[#e4e8ee]

                    outline-none

                    placeholder:text-[#87909c]

                    transition-colors
                    duration-300
                  "
                />
              </div>
            </div>

            {/* People */}

            <div
              className="
                min-h-0
                flex-1
                overflow-y-auto
                px-4
                pb-4
              "
            >
              {callHistory.map((person) => (
                <div
                  key={person.id}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    px-2
                    py-3

                    hover:bg-[#f6f8fb]
                    dark:hover:bg-[#263344]

                    transition-colors
                    duration-200
                  "
                >
                  {/* Person */}

                  <button
                    type="button"
                    onClick={() =>
                      handleConversationPerson(
                        person
                      )
                    }
                    className="
                      flex
                      min-w-0
                      flex-1
                      items-center
                      gap-3
                      text-left
                    "
                  >
                    <img
                      src={person.avatar}
                      alt={person.name}
                      className="
                        h-10
                        w-10
                        flex-shrink-0
                        rounded-full
                        object-cover
                      "
                    />

                    <span
                      className="
                        truncate
                        text-sm
                        font-semibold

                        text-[#111111]
                        dark:text-white

                        transition-colors
                        duration-300
                      "
                    >
                      {person.name}
                    </span>
                  </button>

                  {/* Audio */}

                  <button
                    type="button"
                    onClick={(event) =>
                      handleAudioCall(
                        event,
                        person
                      )
                    }
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full

                      text-[#59ca55]

                      hover:bg-[#eefbea]
                      dark:hover:bg-[#1f3a29]

                      transition

                      active:scale-90
                    "
                    aria-label={`Audio call ${person.name}`}
                  >
                    <Phone size={19} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default CallLogList;