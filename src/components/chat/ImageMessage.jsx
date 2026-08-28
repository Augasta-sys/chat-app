function ImageMessage({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="flex w-full justify-start">
      <div className="max-w-full">
        {/* =================================================
            IMAGE
        ================================================== */}

        <img
          src={message.image}
          alt="Shared abstract image"
          className="
            h-[185px]
            w-[200px]
            rounded-[18px]
            object-cover

            sm:h-[185px]
            sm:w-[200px]
          "
        />

        {/* =================================================
            TIME
        ================================================== */}

        <div
          className="
            mt-1
            flex
            items-center
            gap-2
          "
        >
          <span
            className="
              text-[11px]
              font-medium

              text-[#777b82]
              dark:text-[#8995a5]

              transition-colors
              duration-300
            "
          >
            {message.time}
          </span>
        </div>

        {/* =================================================
            REACTION
        ================================================== */}

        {message.reaction && (
          <div
            className="
              mt-3
              inline-flex
              rounded-[6px]

              bg-white
              dark:bg-[#202a36]

              px-2
              py-1

              text-[12px]
              font-medium

              text-[#555a62]
              dark:text-[#d4dbe5]

              shadow-sm
              dark:shadow-[0_2px_8px_rgba(0,0,0,0.18)]

              transition-colors
              duration-300
            "
          >
            {message.reaction}
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageMessage;