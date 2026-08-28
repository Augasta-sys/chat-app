import emptyState from "../../assets/images/empty-state.png";

function EmptyState({ imgPath = emptyState }) {
  return (
    <section
      className="
        relative
        flex
        h-full
        min-h-0
        min-w-0
        flex-1
        overflow-hidden
        bg-white
        dark:bg-[#11161d]
        transition-colors
        duration-300
      "
    >
      <div
        className="
          flex
          h-full
          min-h-0
          w-full
          min-w-0
          items-center
          justify-center
          overflow-hidden
          px-4
          sm:px-6
          lg:px-10
          xl:px-16
          2xl:px-24
        "
      >
        <img
          src={imgPath}
          alt="Empty state"
          className="
            max-h-[55%]
            w-auto
            max-w-[70%]
            object-contain

            sm:max-h-[58%]
            sm:max-w-[65%]

            lg:max-h-[60%]
            lg:max-w-[55%]
          "
        />
      </div>
    </section>
  );
}

export default EmptyState;