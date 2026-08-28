import { CircleDashed } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ChatListHeader() {
  const navigate = useNavigate();

  return (
    <header
      className="
        flex
        items-center
        justify-between
      "
    >
      <h1
        className="
          text-[30px]
          font-extrabold
          text-black
          dark:text-white
          transition-colors
          duration-300
        "
      >
        Chats
      </h1>

      <button
        type="button"
        onClick={() => navigate("/updates")}
        aria-label="Open updates"
        title="Updates"
        className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-full

          text-[#6b7078]
          dark:text-[#aab2bf]

          transition
          hover:bg-white
          hover:text-[#5792f5]

          dark:hover:bg-white/10
          dark:hover:text-[#5792f5]

          active:scale-95
        "
      >
        <CircleDashed
          size={27}
          strokeWidth={1.8}
        />
      </button>
    </header>
  );
}

export default ChatListHeader;