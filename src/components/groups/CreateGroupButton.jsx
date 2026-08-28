import { Plus } from "lucide-react";

function CreateGroupButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        flex
        w-full
        items-center
        justify-between

        border-b
        border-[#d7dbe1]
        dark:border-[#2d3745]

        px-1
        py-3
        text-left

        transition-colors
        duration-200

        hover:text-[#356cff]
      "
    >
      <span
        className="
          text-[14px]
          font-semibold
          text-[#5792f5]
        "
      >
        Create New Group
      </span>

      <Plus
        size={24}
        strokeWidth={1.7}
        className="text-[#5792f5]"
      />
    </button>
  );
}

export default CreateGroupButton;