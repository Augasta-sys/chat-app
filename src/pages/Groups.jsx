import { useMemo, useState } from "react";

import {
  ChevronLeft,
  ChevronDown,
  MessageCircle,
  Plus,
  Search,
  Send,
  Users,
} from "lucide-react";

import CreateGroupModal from "../components/groups/CreateGroupModal";
import { initialGroups } from "../data/groupData";
import NavigationSidebar from "../components/layout/NavigationSidebar";

function Groups() {
  const [groups, setGroups] = useState(initialGroups);

  const [activeGroup, setActiveGroup] = useState(
    initialGroups[0]
  );

  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [message, setMessage] = useState("");

  const [showConversation, setShowConversation] =
    useState(false);

  /* =====================================================
     FILTER GROUPS
  ====================================================== */

  const filteredGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return groups;
    }

    return groups.filter(
      (group) =>
        group.name.toLowerCase().includes(query) ||
        group.members.toLowerCase().includes(query)
    );
  }, [groups, search]);

  const pinnedGroups = filteredGroups.filter(
    (group) => group.pinned
  );

  const allGroups = filteredGroups.filter(
    (group) => !group.pinned
  );

  /* =====================================================
     SELECT GROUP
  ====================================================== */

  const handleSelectGroup = (group) => {
    setActiveGroup(group);
    setShowConversation(true);
  };

  /* =====================================================
     CREATE GROUP
  ====================================================== */

  const handleCreateGroup = ({
    name,
    members,
  }) => {
    const memberNames = members
      .map((member) => member.name)
      .join(", ");

    const newGroup = {
      id: Date.now(),
      name,
      avatar:
        members[0]?.avatar ||
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=200&q=80",
      members:
        members.length > 0
          ? `Pink Panda, ${memberNames}`
          : "Pink Panda",
      memberCount: members.length + 1,
      pinned: false,
      online: true,

      messages: [
        {
          id: Date.now(),
          sender: "System",
          type: "received",
          text: `Welcome to ${name}! 🎉`,
          time: "Now",
        },
        {
          id: Date.now() + 1,
          sender: "Pink Panda",
          type: "sent",
          text: "Hello everyone!",
          time: "Now",
        },
      ],
    };

    setGroups((current) => [
      ...current,
      newGroup,
    ]);

    setActiveGroup(newGroup);
    setIsModalOpen(false);
    setShowConversation(true);
  };

  /* =====================================================
     SEND MESSAGE
  ====================================================== */

  const handleSendMessage = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || !activeGroup) {
      return;
    }

    const newMessage = {
      id: Date.now(),
      type: "sent",
      text: trimmedMessage,
      time: "Now",
    };

    const updatedGroup = {
      ...activeGroup,
      messages: [
        ...(activeGroup.messages || []),
        newMessage,
      ],
    };

    setGroups((current) =>
      current.map((group) =>
        group.id === activeGroup.id
          ? updatedGroup
          : group
      )
    );

    setActiveGroup(updatedGroup);
    setMessage("");
  };

  /* =====================================================
     ENTER TO SEND
  ====================================================== */

  const handleInputKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSendMessage();
    }
  };

  /* =====================================================
     UI
  ====================================================== */

  return (
    <main
      className="
        flex
        h-screen
        min-h-0
        w-full
        min-w-0
        overflow-hidden
        bg-white
        font-[Manrope]

        dark:bg-[#0f141b]
      "
    >
      {/* =================================================
          LEFT ICON SIDEBAR
      ================================================== */}

      <NavigationSidebar activeItem="groups" />

      {/* =================================================
          EVERYTHING AFTER ICON SIDEBAR
      ================================================== */}

      <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
        {/* =================================================
            GROUP LIST
        ================================================== */}

        <aside
          className={`
            flex
            h-full
            min-h-0
            w-full
            flex-shrink-0
            flex-col
            border-r
            border-[#e3e7ed]
            bg-[#f7f9fd]

            dark:border-[#2a333f]
            dark:bg-[#151c24]

            sm:w-[300px]
            md:w-[310px]
            lg:w-[325px]
            xl:w-[340px]
            2xl:w-[350px]

            ${
              showConversation
                ? "max-sm:hidden"
                : "flex"
            }
          `}
        >
          {/* =================================================
              HEADER
          ================================================== */}

          <header
            className="
              flex
              h-[80px]
              flex-shrink-0
              items-center
              justify-between
              px-4

              sm:px-5
            "
          >
            <h1
              className="
                text-[26px]
                font-extrabold
                tracking-[-0.5px]
                text-black

                dark:text-white

                sm:text-[28px]
              "
            >
              Groups
            </h1>

            <Users
              size={22}
              strokeWidth={1.8}
              className="
                text-[#6b7078]
                dark:text-[#a8b1bc]
              "
            />
          </header>

          {/* =================================================
              SEARCH
          ================================================== */}

          <div className="flex-shrink-0 px-4 sm:px-5">
            <div
              className="
                flex
                h-[48px]
                w-full
                items-center
                rounded-xl
                border
                border-[#e1e6ed]
                bg-[#eaf2fd]
                px-4
                transition

                dark:border-[#34404e]
                dark:bg-[#202b38]

                focus-within:border-[#5792f5]
              "
            >
              <Search
                size={20}
                strokeWidth={1.8}
                className="
                  mr-3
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
                  text-sm
                  text-black
                  outline-none

                  dark:text-white

                  placeholder:text-[#5792f5]
                "
              />
            </div>
          </div>

          {/* =================================================
              CREATE GROUP
          ================================================== */}

          <div className="flex-shrink-0 px-4 sm:px-5">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="
                flex
                w-full
                items-center
                justify-between
                border-b
                border-[#d5dae1]
                py-4
                text-left
                text-[14px]
                font-semibold
                text-[#5792f5]
                transition

                dark:border-[#34404e]

                hover:text-[#376cff]
              "
            >
              <span>Create New Group</span>

              <Plus
                size={22}
                strokeWidth={1.7}
              />
            </button>
          </div>

          {/* =================================================
              GROUP LIST
          ================================================== */}

          <div
            className="
              min-h-0
              flex-1
              overflow-y-auto
              overflow-x-hidden
              px-4
              py-5

              [scrollbar-width:thin]

              sm:px-5
            "
          >
            {/* =================================================
                PINNED
            ================================================== */}

            {pinnedGroups.length > 0 && (
              <section>
                <h2
                  className="
                    mb-4
                    text-[13px]
                    font-semibold
                    text-[#70757d]

                    dark:text-[#9ca6b2]
                  "
                >
                  Pinned
                </h2>

                <div className="space-y-3">
                  {pinnedGroups.map((group) => (
                    <GroupListItem
                      key={group.id}
                      group={group}
                      active={
                        activeGroup?.id === group.id
                      }
                      onClick={() =>
                        handleSelectGroup(group)
                      }
                    />
                  ))}
                </div>
              </section>
            )}

            {/* =================================================
                ALL GROUPS
            ================================================== */}

            <section
              className={
                pinnedGroups.length
                  ? "mt-7"
                  : ""
              }
            >
              <h2
                className="
                  mb-4
                  text-[13px]
                  font-semibold
                  text-[#70757d]

                  dark:text-[#9ca6b2]
                "
              >
                All Groups
              </h2>

              <div className="space-y-3">
                {allGroups.map((group) => (
                  <GroupListItem
                    key={group.id}
                    group={group}
                    active={
                      activeGroup?.id === group.id
                    }
                    onClick={() =>
                      handleSelectGroup(group)
                    }
                  />
                ))}
              </div>

              {!filteredGroups.length && (
                <div className="py-12 text-center">
                  <p
                    className="
                      text-sm
                      text-[#858991]

                      dark:text-[#9ca6b2]
                    "
                  >
                    No groups found
                  </p>
                </div>
              )}
            </section>
          </div>
        </aside>

        {/* =================================================
            GROUP CONVERSATION
        ================================================== */}

        <section
          className={`
            flex
            min-h-0
            min-w-0
            flex-1
            flex-col
            bg-[#eef4fd]

            dark:bg-[#151c24]

            ${
              showConversation
                ? "flex"
                : "max-sm:hidden sm:flex"
            }
          `}
        >
          {/* =================================================
              HEADER
          ================================================== */}

          <header
            className="
              flex
              h-[80px]
              flex-shrink-0
              items-center
              border-b
              border-[#e1e5eb]
              bg-white
              px-4

              dark:border-[#2a333f]
              dark:bg-[#1b232d]

              sm:px-6
            "
          >
            {/* MOBILE BACK */}

            <button
              type="button"
              onClick={() =>
                setShowConversation(false)
              }
              aria-label="Back to groups"
              className="
                mr-3
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                text-[#555b63]
                transition

                dark:text-[#aeb7c2]

                hover:bg-[#eef2f7]
                dark:hover:bg-[#26313d]

                sm:hidden
              "
            >
              <ChevronLeft size={23} />
            </button>

            {activeGroup && (
              <>
                {/* GROUP AVATAR */}

                <img
                  src={activeGroup.avatar}
                  alt={activeGroup.name}
                  className="
                    h-11
                    w-11
                    flex-shrink-0
                    rounded-full
                    object-cover
                  "
                />

                {/* GROUP INFO */}

                <div className="ml-3 min-w-0">
                  <h2
                    className="
                      truncate
                      text-[15px]
                      font-bold
                      text-black

                      dark:text-white

                      sm:text-[16px]
                    "
                  >
                    {activeGroup.name}
                  </h2>

                  <p
                    className="
                      mt-0.5
                      truncate
                      text-[12px]
                      text-[#70757d]

                      dark:text-[#9ca6b2]

                      sm:text-[13px]
                    "
                  >
                    {activeGroup.members}
                  </p>
                </div>

                {/* HEADER ACTIONS */}

                <div className="ml-auto flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Search group"
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      text-[#555b63]
                      transition

                      dark:text-[#aeb7c2]

                      hover:bg-[#f0f3f7]
                      dark:hover:bg-[#26313d]
                    "
                  >
                    <Search size={21} />
                  </button>

                  <button
                    type="button"
                    aria-label="Group options"
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      text-[#555b63]
                      transition

                      dark:text-[#aeb7c2]

                      hover:bg-[#f0f3f7]
                      dark:hover:bg-[#26313d]
                    "
                  >
                    <ChevronDown size={21} />
                  </button>
                </div>
              </>
            )}
          </header>

          {/* =================================================
              MESSAGES
          ================================================== */}

          <div
            className="
              min-h-0
              flex-1
              overflow-y-auto
              overflow-x-hidden
              px-4
              py-6

              sm:px-8
              md:px-10
              lg:px-12
              xl:px-14
            "
          >
            <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-5">
              {/* DATE */}

              <div className="my-2 flex items-center gap-4">
                <div
                  className="
                    h-px
                    flex-1
                    bg-[#d8dee8]

                    dark:bg-[#34404e]
                  "
                />

                <span
                  className="
                    flex-shrink-0
                    text-xs
                    text-[#70757d]

                    dark:text-[#9ca6b2]
                  "
                >
                  Today
                </span>

                <div
                  className="
                    h-px
                    flex-1
                    bg-[#d8dee8]

                    dark:bg-[#34404e]
                  "
                />
              </div>

              {/* MESSAGES */}

              {activeGroup?.messages?.map(
                (item) => (
                  <GroupMessage
                    key={item.id}
                    message={item}
                  />
                )
              )}
            </div>
          </div>

          {/* =================================================
              MESSAGE INPUT
          ================================================== */}

          <div
            className="
              flex-shrink-0
              border-t
              border-[#dfe4eb]
              bg-white
              p-3

              dark:border-[#2a333f]
              dark:bg-[#1b232d]

              sm:p-4
            "
          >
            <div className="flex items-center gap-3">
              {/* INPUT */}

              <div
                className="
                  flex
                  h-[50px]
                  min-w-0
                  flex-1
                  items-center
                  rounded-xl
                  bg-[#eaf2fd]
                  px-4

                  dark:bg-[#202b38]
                "
              >
                <input
                  type="text"
                  value={message}
                  onChange={(event) =>
                    setMessage(event.target.value)
                  }
                  onKeyDown={handleInputKeyDown}
                  placeholder="Write a message ..."
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    text-sm
                    text-[#222]
                    outline-none

                    dark:text-white

                    placeholder:text-[#5792f5]
                  "
                />
              </div>

              {/* SEND */}

              <button
                type="button"
                onClick={handleSendMessage}
                className="
                  flex
                  h-[50px]
                  w-[50px]
                  flex-shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-[#5792f5]
                  text-white
                  transition
                  hover:bg-[#4784ea]
                  active:scale-95
                "
              >
                <Send
                  size={21}
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* =================================================
          CREATE GROUP MODAL
      ================================================== */}

      <CreateGroupModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onCreate={handleCreateGroup}
      />
    </main>
  );
}

/* =========================================================
   GROUP LIST ITEM
========================================================= */

function GroupListItem({
  group,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        flex
        w-full
        items-center
        gap-3
        rounded-2xl
        p-3
        text-left
        transition

        ${
          active
            ? "bg-[#5792f5] text-white"
            : `
              bg-white
              text-black
              hover:bg-[#eef4fd]

              dark:bg-[#1d2630]
              dark:text-white
              dark:hover:bg-[#26313d]
            `
        }
      `}
    >
      {/* AVATAR */}

      <img
        src={group.avatar}
        alt={group.name}
        className="
          h-11
          w-11
          flex-shrink-0
          rounded-full
          object-cover
        "
      />

      {/* CONTENT */}

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p
            className={`
              truncate
              text-[14px]
              font-bold

              ${
                active
                  ? "text-white"
                  : `
                    text-[#15171a]
                    dark:text-white
                  `
              }
            `}
          >
            {group.name}
          </p>

          <span
            className={`
              flex-shrink-0
              text-[11px]

              ${
                active
                  ? "text-white"
                  : `
                    text-[#70757d]
                    dark:text-[#9ca6b2]
                  `
              }
            `}
          >
            9:36
          </span>
        </div>

        <p
          className={`
            mt-1
            truncate
            text-[12px]

            ${
              active
                ? "text-white"
                : `
                  text-[#70757d]
                  dark:text-[#9ca6b2]
                `
            }
          `}
        >
          {group.messages?.[
            group.messages.length - 1
          ]?.text || group.members}
        </p>
      </div>
    </button>
  );
}

/* =========================================================
   GROUP MESSAGE
========================================================= */

function GroupMessage({ message }) {
  const isSent = message.type === "sent";

  return (
    <div
      className={`flex w-full ${
        isSent
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[80%]
          rounded-2xl
          px-4
          py-3
          text-sm
          leading-5
          shadow-sm

          sm:max-w-[70%]

          ${
            isSent
              ? "rounded-br-md bg-[#5792f5] text-white"
              : `
                rounded-bl-md
                bg-white
                text-[#333]

                dark:bg-[#202a35]
                dark:text-[#e5e7eb]
              `
          }
        `}
      >
        {message.text}

        <div
          className={`
            mt-1
            text-right
            text-[10px]

            ${
              isSent
                ? "text-white/75"
                : `
                  text-[#858991]
                  dark:text-[#8f9aa7]
                `
            }
          `}
        >
          {message.time}
        </div>
      </div>
    </div>
  );
}

export default Groups;