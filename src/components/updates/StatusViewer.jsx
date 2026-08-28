import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Send,
  Smile,
  Trash2,
  X,
} from "lucide-react";

function StatusViewer({
  viewerState,
  status,
  currentImageIndex = 0,
  draftImages = [],
  draftText = "",
  setDraftText,
  onPublish,
  onRemoveDraftImage,
  onClose,
  onPrevious,
  onNext,
}) {
  /*
   * =====================================================
   * EMPTY
   * =====================================================
   */

  if (viewerState === "empty") {
    return (
     <section
  className="
    flex
    h-full
    w-full
    items-center
    justify-center
    bg-[#f8fafc]
    dark:bg-[#11161d]
    transition-colors
    duration-300
  "
>
        <div className="flex flex-col items-center text-center">
          <div
            className="
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              border-2
              border-dashed
              border-[#c4cbd5] dark:border-[#4a5666]
            "
          >
            <Smile
  size={30}
  strokeWidth={1.5}
  className="
    text-[#89919d]
    dark:text-[#9da8b7]
  "
/>
          </div>

        <p
  className="
    mt-5
    text-sm
    font-medium
    text-[#777e87]
    dark:text-[#9da8b7]
  "
>
  Click on an update to view
</p>
        </div>
      </section>
    );
  }

  /*
   * =====================================================
   * EDIT / UPLOAD MY STATUS
   * =====================================================
   */

  if (viewerState === "editing") {
    const currentDraft =
      draftImages[currentImageIndex];

    return (
      <section
        className="
          relative
          flex
          h-full
          w-full
          flex-col
          overflow-hidden
          bg-[#f1f3f6] dark:bg-[#11161d]
        "
      >
        {/* HEADER */}

        <header
          className="
            absolute
            left-0
            right-0
            top-0
            z-40
            flex
            items-center
            justify-between
            px-4
            py-4

            sm:px-6

            lg:px-8
          "
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-black/25
              text-white
              backdrop-blur-md
              transition

              hover:bg-black/40
              active:scale-95
            "
          >
            <ArrowLeft size={21} />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Delete"
              onClick={onClose}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-black/25
                text-white
                backdrop-blur-md

                hover:bg-black/40
              "
            >
              <Trash2 size={19} />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-black/25
                text-white
                backdrop-blur-md

                hover:bg-black/40
              "
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* IMAGE */}

        <div
          className="
            flex
            min-h-0
            flex-1
            items-center
            justify-center
            px-4
            pb-[155px]
            pt-[70px]

            sm:px-8
          "
        >
          <div
            className="
              relative
              h-full
              max-h-[760px]
              w-full
              max-w-md
              overflow-hidden
              rounded-2xl
              bg-black
              shadow-2xl
            "
          >
            {currentDraft && (
              <img
                src={currentDraft.url}
                alt="Status preview"
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                "
              />
            )}

            {/* CAPTION PREVIEW */}

            {draftText.trim() && (
              <div
                className="
                  absolute
                  bottom-5
                  left-4
                  right-4
                  z-20
                  rounded-xl
                  bg-black/45
                  px-4
                  py-3
                  text-center
                  text-sm
                  font-medium
                  text-white
                  backdrop-blur-sm
                "
              >
                {draftText}
              </div>
            )}
          </div>
        </div>

        {/* =================================================
            BOTTOM COMPOSER
        ================================================= */}

        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            z-50
            bg-gradient-to-t
            from-black/60
            via-black/30
            to-transparent
            px-4
            pb-5
            pt-12

            sm:px-6

            lg:px-8
          "
        >
          {/* IMAGE THUMBNAILS */}

          {draftImages.length > 1 && (
            <div
              className="
                mx-auto
                mb-3
                flex
                w-full
                max-w-[760px]
                gap-2
                overflow-x-auto
                pb-1
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              {draftImages.map(
                (image, index) => (
                  <div
                    key={image.id}
                    className="
                      relative
                      h-14
                      w-14
                      flex-shrink-0
                      overflow-hidden
                      rounded-lg
                      border-2
                      border-white
                    "
                  >
                    <img
                      src={image.url}
                      alt={`Status ${index + 1}`}
                      className="
                        h-full
                        w-full
                        object-cover
                      "
                    />

                    <button
                      type="button"
                      onClick={() =>
                        onRemoveDraftImage(
                          image.id
                        )
                      }
                      aria-label="Remove image"
                      className="
                        absolute
                        right-0.5
                        top-0.5
                        flex
                        h-4
                        w-4
                        items-center
                        justify-center
                        rounded-full
                        bg-[#5792f5]
                        text-white
                      "
                    >
                      <X size={9} />
                    </button>
                  </div>
                )
              )}
            </div>
          )}

          {/* =================================================
              CAPTION INPUT
          ================================================= */}

        <div
  className="
    mx-auto
    flex
    w-full
    max-w-[760px]
    items-center
    gap-1.5
    rounded-full
    bg-white
    dark:bg-[#202b39]
    p-1.5
    shadow-xl
  "
>
            {/* TEXT INPUT */}

          <input
  type="text"
  value={draftText}
  onChange={(event) =>
    setDraftText(event.target.value)
  }
  onKeyDown={(event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      onPublish();
    }
  }}
  placeholder="Write a caption..."
  className="
    min-w-0
    flex-1
    bg-transparent
    px-4
    py-2
    text-[13px]
    text-[#20242a]
    dark:text-white
    outline-none
    placeholder:text-[#969ca5]
  "
/>

            {/* =================================================
                EMOJI BUTTON

                Clicking it inserts an emoji.
            ================================================= */}

            <button
              type="button"
              aria-label="Add emoji"
              title="Add emoji"
              onClick={() => {
                setDraftText(
                  (previous) =>
                    `${previous} 😊`
                );
              }}
             className="
  flex
  h-10
  w-10
  flex-shrink-0
  items-center
  justify-center
  rounded-full

  text-[#717780]
  dark:text-[#aeb8c5]

  transition

  hover:bg-[#f0f3f7]
  dark:hover:bg-white/10

  hover:text-[#5792f5]

  active:scale-95
"
            >
              <Smile size={20} />
            </button>

            {/* =================================================
                SEND
            ================================================= */}

            <button
              type="button"
              onClick={onPublish}
              disabled={!draftImages.length}
              aria-label="Send status"
              title="Send status"
              className="
                flex
                h-10
                w-10
                flex-shrink-0
                items-center
                justify-center
                rounded-full
                bg-[#5792f5]
                text-white
                shadow-sm
                transition

                hover:bg-[#4d87e7]

                active:scale-95

                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              <Send
                size={18}
                strokeWidth={2}
                fill="currentColor"
              />
            </button>
          </div>
        </div>
      </section>
    );
  }

  /*
   * =====================================================
   * VIEW PUBLISHED STATUS
   * =====================================================
   */

  const images = status?.images || [];

  const currentImage =
    images[currentImageIndex];

  if (!currentImage) {
    return null;
  }

  return (
    <section
      className="
        relative
        flex
        h-full
        w-full
        flex-col
        overflow-hidden
        bg-[#f2f4f7]
dark:bg-[#11161d]
      "
    >
      {/* HEADER */}

      <header
        className="
          absolute
          left-0
          right-0
          top-0
          z-40
          flex
          items-center
          justify-between
          px-4
          py-4

          sm:px-6

          lg:px-8
        "
      >
        <div
          className="
            flex
            items-center
            gap-3
            rounded-full
            bg-black/30
            px-3
            py-2
            text-white
            backdrop-blur-md
          "
        >
          <img
            src={status.avatar}
            alt={status.name}
            className="
              h-8
              w-8
              rounded-full
              object-cover
            "
          />

          <div>
            <p
              className="
                text-xs
                font-bold
              "
            >
              {status.name}
            </p>

            <p
              className="
                text-[10px]
                text-white/75
              "
            >
              {status.own
                ? "Just now"
                : status.time}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close status"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-black/30
            text-white
            backdrop-blur-md

            hover:bg-black/45
          "
        >
          <X size={20} />
        </button>
      </header>

      {/* STATUS IMAGE */}

      <div
        className="
          relative
          flex
          min-h-0
          flex-1
          items-center
          justify-center
          px-4
          py-14

          sm:px-10
        "
      >
        {/* PREVIOUS */}

        {images.length > 1 && (
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous status"
            className="
              absolute
              left-2
              top-1/2
              z-30
              hidden
              h-11
              w-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              bg-black/10
              text-[#555b63]
              backdrop-blur-sm

              hover:bg-black/20

              sm:flex
            "
          >
            <ChevronLeft size={25} />
          </button>
        )}

        {/* =================================================
            IMAGE WRAPPER

            relative + overflow-hidden
            keeps progress bars inside.
        ================================================= */}

        <div
          className="
            relative
            h-full
            max-h-[780px]
            w-full
            max-w-md
            overflow-hidden
            rounded-2xl
            bg-black
            shadow-2xl
          "
        >
          {/* PROGRESS */}

          <div
            className="
              absolute
              left-2
              right-2
              top-2
              z-30
              flex
              gap-1
            "
          >
            {images.map(
              (_, index) => (
                <div
                  key={index}
                  className="
                    h-[3px]
                    flex-1
                    overflow-hidden
                    rounded-full
                    bg-white/30
                  "
                >
                  <div
                    className={`
                      h-full
                      rounded-full
                      bg-white
                      ${
                        index <=
                        currentImageIndex
                          ? "w-full"
                          : "w-0"
                      }
                    `}
                  />
                </div>
              )
            )}
          </div>

          <img
            src={currentImage}
            alt="Status"
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
            "
          />

          {status.text && (
            <div
              className="
                absolute
                bottom-5
                left-4
                right-4
                z-20
                rounded-xl
                bg-black/45
                px-4
                py-3
                text-center
                text-sm
                font-medium
                text-white
                backdrop-blur-sm
              "
            >
              {status.text}
            </div>
          )}
        </div>

        {/* NEXT */}

        {images.length > 1 && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next status"
            className="
              absolute
              right-2
              top-1/2
              z-30
              hidden
              h-11
              w-11
              -translate-y-1/2
              items-center
              justify-center
              rounded-full
              bg-black/10
              text-[#555b63]
              backdrop-blur-sm

              hover:bg-black/20

              sm:flex
            "
          >
            <ChevronRight size={25} />
          </button>
        )}
      </div>

      {/* MOBILE TAP AREAS */}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={onPrevious}
            aria-label="Previous status"
            className="
              absolute
              bottom-0
              left-0
              top-20
              z-20
              w-1/3

              sm:hidden
            "
          />

          <button
            type="button"
            onClick={onNext}
            aria-label="Next status"
            className="
              absolute
              bottom-0
              right-0
              top-20
              z-20
              w-1/3

              sm:hidden
            "
          />
        </>
      )}
    </section>
  );
}

export default StatusViewer;