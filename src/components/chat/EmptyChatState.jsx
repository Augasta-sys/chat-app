import emptyState from "../../assets/images/empty-state.png";

function EmptyChatState() {
  return (
    <section
      className="
        flex
        h-full
        min-w-0
        flex-1
        flex-col
        items-center
        justify-center

        border-b-[7px]
        border-[#5792f5]

        bg-white
        dark:bg-[#11161d]

        transition-colors
        duration-300
      "
    >
      <img
        src={emptyState}
        alt="Select a conversation"
        className="
          h-[210px]
          w-[210px]
          object-contain

          sm:h-[230px]
          sm:w-[230px]

          lg:h-[250px]
          lg:w-[250px]
        "
      />

      <p
        className="
          mt-[55px]
          px-5
          text-center
          text-[15px]
          font-bold
          leading-6

          text-[#111111]
          dark:text-white

          transition-colors
          duration-300
        "
      >
        Select a conversation or start a{" "}
        <button
          type="button"
          className="
            text-[#5792f5]
            hover:underline
          "
        >
          new one
        </button>
      </p>
    </section>
  );
}

export default EmptyChatState;