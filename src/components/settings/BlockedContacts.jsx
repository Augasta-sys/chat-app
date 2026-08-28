import {
  ChevronLeft,
  Plus,
  X,
} from "lucide-react";

function BlockedContacts({
  blockedContacts,
  onBack,
  onOpenModal,
  onUnblock,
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
      {/* =====================================================
          HEADER
      ====================================================== */}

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
            dark:hover:bg-[#263241]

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
          Blocked Contacts
        </h1>
      </header>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          px-5
          pb-8

          sm:px-6
        "
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {/* =================================================
            BLOCK NEW CONTACT
        ================================================== */}

        <button
          type="button"
          onClick={onOpenModal}
          className="
            flex
            w-full
            items-center
            justify-between

            border-b
            border-[#bfc3c8]
            dark:border-[#364150]

            pb-3
            pt-1
            text-left

            transition-colors
            duration-200

            hover:border-[#5792f5]
          "
        >
          <span
            className="
              text-[14px]
              font-semibold
              text-[#5792f5]

              sm:text-[15px]
            "
          >
            Block New Contact
          </span>

          <Plus
            size={25}
            strokeWidth={1.8}
            className="text-[#5792f5]"
          />
        </button>

        {/* =================================================
            BLOCKED LIST
        ================================================== */}

        <div
          className="
            mt-8
            flex
            flex-col
            gap-4
          "
        >
          {blockedContacts.map((person) => (
            <div
              key={person.id}
              className="
                flex
                min-w-0
                items-center
                gap-3
                rounded-2xl

                bg-white
                dark:bg-[#1a2330]

                px-4
                py-4

                shadow-[0_2px_12px_rgba(0,0,0,0.04)]
                dark:shadow-[0_2px_12px_rgba(0,0,0,0.20)]

                transition-colors
                duration-300
              "
            >
              {/* AVATAR */}

              <img
                src={person.avatar}
                alt={person.name}
                className="
                  h-12
                  w-12
                  flex-shrink-0
                  rounded-full
                  object-cover
                "
              />

              {/* DETAILS */}

              <div className="min-w-0 flex-1">
                <p
                  className="
                    truncate
                    text-[15px]
                    font-bold

                    text-[#111111]
                    dark:text-white

                    transition-colors
                    duration-300
                  "
                >
                  {person.name}
                </p>

                <p
                  className="
                    mt-1
                    truncate
                    text-[13px]

                    text-[#777777]
                    dark:text-[#9aa5b4]

                    transition-colors
                    duration-300
                  "
                >
                  {person.status || "Available"}
                </p>
              </div>

              {/* =================================================
                  UNBLOCK
              ================================================== */}

              <button
                type="button"
                onClick={() =>
                  onUnblock(person.id)
                }
                aria-label={`Unblock ${person.name}`}
                className="
                  flex
                  h-8
                  w-8
                  flex-shrink-0
                  items-center
                  justify-center
                  rounded-full

                  text-[#777777]
                  dark:text-[#9aa5b4]

                  transition-all
                  duration-200

                  hover:bg-[#f0f2f5]
                  dark:hover:bg-[#293545]

                  hover:text-[#444]
                  dark:hover:text-white

                  active:scale-95
                "
              >
                <X
                  size={18}
                  strokeWidth={2}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlockedContacts;