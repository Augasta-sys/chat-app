import { useState } from "react";
import { Check, X } from "lucide-react";

const availableMembers = [
  {
    id: 1,
    name: "Chip",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 2,
    name: "Turtle",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 3,
    name: "Owl",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
  },
  {
    id: 4,
    name: "Rabbit",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80",
  },
];

function CreateGroupModal({
  isOpen,
  onClose,
  onCreate,
}) {
  const [groupName, setGroupName] = useState("");
  const [selectedMembers, setSelectedMembers] =
    useState([]);

  if (!isOpen) {
    return null;
  }

  const toggleMember = (member) => {
    setSelectedMembers((current) => {
      const exists = current.some(
        (item) => item.id === member.id
      );

      if (exists) {
        return current.filter(
          (item) => item.id !== member.id
        );
      }

      return [...current, member];
    });
  };

  const removeMember = (memberId) => {
    setSelectedMembers((current) =>
      current.filter(
        (member) => member.id !== memberId
      )
    );
  };

  const handleCreate = () => {
    const trimmedName = groupName.trim();

    if (!trimmedName) {
      return;
    }

    onCreate({
      name: trimmedName,
      members: selectedMembers,
    });

    setGroupName("");
    setSelectedMembers([]);
    onClose();
  };

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center

        bg-black/25
        dark:bg-black/55

        px-4
        py-6
        backdrop-blur-sm

        transition-colors
        duration-300
      "
      onMouseDown={handleOverlayClick}
    >
      <div
        className="
          relative
          max-h-[90vh]
          w-full
          max-w-[400px]
          overflow-y-auto
          rounded-2xl

          bg-white
          dark:bg-[#18202d]

          p-6
          shadow-2xl

          transition-colors
          duration-300

          sm:p-8
        "
        onMouseDown={(event) =>
          event.stopPropagation()
        }
      >
        {/* CLOSE */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close create group"
          className="
            absolute
            right-5
            top-5
            flex
            h-8
            w-8
            items-center
            justify-center
            rounded-full

            bg-[#777b7e]
            text-white

            transition

            hover:bg-[#55595c]
            active:scale-95
          "
        >
          <X
            size={18}
            strokeWidth={2.5}
          />
        </button>

        {/* TITLE */}

        <h2
          className="
            pr-10
            text-[21px]
            font-bold
            tracking-[-0.3px]

            text-black
            dark:text-white

            transition-colors
            duration-300

            sm:text-[22px]
          "
        >
          Create New Group
        </h2>

        {/* NAME */}

        <div
          className="
            relative
            mt-9
            rounded-lg
            border
            border-[#5792f5]
          "
        >
          <span
            className="
              absolute
              -top-[9px]
              left-3
              bg-white
              dark:bg-[#18202d]

              px-1
              text-[12px]
              font-medium
              text-[#5792f5]

              transition-colors
              duration-300
            "
          >
            Name
          </span>

          <input
            type="text"
            value={groupName}
            onChange={(event) =>
              setGroupName(event.target.value)
            }
            placeholder="Group Name"
            className="
              h-[54px]
              w-full
              rounded-lg
              bg-transparent
              px-3

              text-[15px]
              text-black
              dark:text-white

              outline-none

              placeholder:text-[#4c5157]
              dark:placeholder:text-[#8995a5]

              transition-colors
              duration-300
            "
          />
        </div>

        {/* MEMBERS */}

        <div
          className="
            relative
            mt-8
            rounded-lg
            border
            border-[#d7dce3]
            dark:border-[#3a4656]

            transition-colors
            duration-300
          "
        >
          <span
            className="
              absolute
              -top-[9px]
              left-3

              bg-white
              dark:bg-[#18202d]

              px-1
              text-[12px]
              font-medium

              text-[#9298a0]
              dark:text-[#9da8b7]

              transition-colors
              duration-300
            "
          >
            Members
          </span>

          <div className="flex min-h-[56px] flex-wrap gap-2 p-3">
            {selectedMembers.length === 0 && (
              <span
                className="
                  self-center
                  text-sm

                  text-[#a0a5ab]
                  dark:text-[#8995a5]
                "
              >
                Add members
              </span>
            )}

            {selectedMembers.map((member) => (
              <div
                key={member.id}
                className="
                  flex
                  items-center
                  gap-1.5
                  rounded-full

                  bg-[#eef1f4]
                  dark:bg-[#263344]

                  py-1
                  pl-1
                  pr-2

                  transition-colors
                  duration-300
                "
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="
                    h-5
                    w-5
                    rounded-full
                    object-cover
                  "
                />

                <span
                  className="
                    text-xs
                    font-medium

                    text-[#30343a]
                    dark:text-[#dce2ea]
                  "
                >
                  {member.name}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    removeMember(member.id)
                  }
                  className="
                    flex
                    h-4
                    w-4
                    items-center
                    justify-center
                    rounded-full

                    bg-[#d2d6db]
                    text-[#73787e]

                    hover:bg-[#c1c6cc]
                    dark:bg-[#3a4656]
                    dark:text-[#b9c3cf]
                    dark:hover:bg-[#465365]
                  "
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* MEMBER OPTIONS */}

        <div className="mt-4 space-y-2">
          {availableMembers.map((member) => {
            const selected = selectedMembers.some(
              (item) => item.id === member.id
            );

            return (
              <button
                key={member.id}
                type="button"
                onClick={() =>
                  toggleMember(member)
                }
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-xl
                  px-3
                  py-2
                  text-left

                  transition-colors
                  duration-200

                  hover:bg-[#f3f6fa]
                  dark:hover:bg-[#263344]
                "
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="
                    h-9
                    w-9
                    rounded-full
                    object-cover
                  "
                />

                <span
                  className="
                    flex-1
                    text-sm
                    font-medium

                    text-black
                    dark:text-white

                    transition-colors
                    duration-300
                  "
                >
                  {member.name}
                </span>

                <span
                  className={`
                    flex
                    h-5
                    w-5
                    items-center
                    justify-center
                    rounded-full
                    border

                    ${
                      selected
                        ? "border-[#5792f5] bg-[#5792f5] text-white"
                        : "border-[#cfd4da] dark:border-[#4a5666]"
                    }
                  `}
                >
                  {selected && <Check size={13} />}
                </span>
              </button>
            );
          })}
        </div>

        {/* CREATE */}

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            disabled={!groupName.trim()}
            onClick={handleCreate}
            className="
              rounded-lg
              bg-[#376cff]
              px-8
              py-3
              text-sm
              font-bold
              text-white
              shadow-[0_8px_18px_rgba(55,108,255,0.22)]
              transition

              hover:bg-[#2d5fe8]
              active:scale-95

              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateGroupModal;