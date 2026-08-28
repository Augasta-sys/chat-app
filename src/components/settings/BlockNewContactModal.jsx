import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";

function BlockNewContactModal({
  contacts,
  blockedContacts,
  onClose,
  onBlock,
}) {
  const [search, setSearch] = useState("");

  const availableContacts = useMemo(() => {
    const blockedIds = new Set(
      blockedContacts.map(
        (person) => person.id
      )
    );

    return contacts.filter((person) => {
      if (blockedIds.has(person.id)) {
        return false;
      }

      return person.name
        .toLowerCase()
        .includes(search.toLowerCase());
    });
  }, [
    contacts,
    blockedContacts,
    search,
  ]);

  return (
    <div
      className="
        fixed
        inset-0
        z-[9999]
        flex
        items-center
        justify-center

        bg-black/25
        dark:bg-black/60

        px-4
        backdrop-blur-sm

        transition-colors
        duration-300
      "
      onClick={onClose}
    >
      <section
        className="
          flex
          max-h-[90vh]
          w-full
          flex-col
          overflow-hidden
          rounded-2xl

          bg-white
          dark:bg-[#18202d]

          shadow-2xl

          transition-colors
          duration-300

          sm:max-w-[400px]
          lg:max-w-[440px]
        "
        onClick={(event) =>
          event.stopPropagation()
        }
      >
        {/* =================================================
            HEADER
        ================================================== */}

        <header
          className="
            flex
            flex-shrink-0
            items-center
            gap-4

            border-b
            border-[#d9dce0]
            dark:border-[#303b4a]

            px-5
            py-4

            sm:px-6
          "
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="
              flex
              h-8
              w-8
              flex-shrink-0
              items-center
              justify-center
              rounded-full

              text-[#777]
              dark:text-[#aab4c2]

              transition

              hover:bg-[#f0f2f5]
              dark:hover:bg-[#293545]

              active:scale-95
            "
          >
            <X
              size={23}
              strokeWidth={2}
            />
          </button>

          <h2
            className="
              flex-1
              text-center
              text-[18px]
              font-bold

              text-[#111111]
              dark:text-white

              transition-colors
              duration-300

              sm:text-[19px]
            "
          >
            Block New Contact
          </h2>

          {/* Keeps title centered */}

          <div
            className="
              h-8
              w-8
              flex-shrink-0
            "
          />
        </header>

        {/* =================================================
            SEARCH
        ================================================== */}

        <div
          className="
            flex-shrink-0
            px-5
            py-5

            sm:px-6
          "
        >
          <div
            className="
              flex
              h-[50px]
              items-center
              gap-3
              rounded-2xl

              bg-[#eaf2ff]
              dark:bg-[#263548]

              px-4

              transition-colors
              duration-300
            "
          >
            <Search
              size={21}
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
                text-[14px]

                text-[#222]
                dark:text-[#e4e9f0]

                outline-none

                placeholder:text-[#5792f5]
              "
            />
          </div>
        </div>

        {/* =================================================
            CONTACT LIST
        ================================================== */}

        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
            px-5
            pb-5

            sm:px-6
          "
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {availableContacts.length === 0 ? (
            <p
              className="
                py-8
                text-center
                text-[14px]

                text-[#777]
                dark:text-[#9aa5b4]
              "
            >
              No contacts found
            </p>
          ) : (
            <div className="flex flex-col">
              {availableContacts.map(
                (person) => (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() =>
                      onBlock(person)
                    }
                    className="
                      flex
                      w-full
                      items-center
                      gap-4
                      rounded-xl
                      px-2
                      py-4
                      text-left

                      transition-colors
                      duration-200

                      hover:bg-[#f5f7fa]
                      dark:hover:bg-[#263344]

                      active:bg-[#edf2f7]
                      dark:active:bg-[#2b394b]
                    "
                  >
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

                    <div className="min-w-0">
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
                        {person.status ||
                          "Available"}
                      </p>
                    </div>
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default BlockNewContactModal;