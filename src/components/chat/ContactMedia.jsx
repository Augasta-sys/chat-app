import {
  ArrowLeft,
  FileText,
  Image,
  Link,
  X,
} from "lucide-react";

function ContactMedia({
  isOpen,
  onClose,
  images = [],
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-[120]
        flex
        flex-col
        bg-white
      "
    >
      {/* =================================================
          HEADER
      ================================================== */}

      <header
        className="
          flex
          h-[72px]
          flex-shrink-0
          items-center
          gap-4
          border-b
          border-[#e5e7eb]
          px-5
        "
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Back"
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            text-[#555a61]
            transition

            hover:bg-[#eef4fd]
            hover:text-[#5792f5]
          "
        >
          <ArrowLeft size={21} />
        </button>

        <div>
          <h2
            className="
              text-[17px]
              font-bold
              text-[#222222]
            "
          >
            Media, links and docs
          </h2>

          <p
            className="
              mt-0.5
              text-[12px]
              text-[#777b82]
            "
          >
            201 items
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="
            ml-auto
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            text-[#777b82]
            transition

            hover:bg-[#f3f5f8]
          "
        >
          <X size={20} />
        </button>
      </header>

      {/* =================================================
          CATEGORY TABS
      ================================================== */}

      <div
        className="
          flex
          flex-shrink-0
          gap-6
          overflow-x-auto
          border-b
          border-[#e5e7eb]
          px-5
          py-4
          [scrollbar-width:none]
        "
      >
        <button
          type="button"
          className="
            flex
            flex-shrink-0
            items-center
            gap-2
            text-[13px]
            font-semibold
            text-[#5792f5]
          "
        >
          <Image size={17} />
          Media
        </button>

        <button
          type="button"
          className="
            flex
            flex-shrink-0
            items-center
            gap-2
            text-[13px]
            font-medium
            text-[#777b82]
          "
        >
          <Link size={17} />
          Links
        </button>

        <button
          type="button"
          className="
            flex
            flex-shrink-0
            items-center
            gap-2
            text-[13px]
            font-medium
            text-[#777b82]
          "
        >
          <FileText size={17} />
          Docs
        </button>
      </div>

      {/* =================================================
          MEDIA GRID
      ================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          p-5

          sm:p-6
        "
      >
        <div
          className="
            grid
            grid-cols-2
            gap-3

            sm:grid-cols-3
            sm:gap-4

            lg:grid-cols-4
          "
        >
          {[
            ...images,
            ...images,
            ...images,
            ...images,
          ].map(
            (image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                className="
                  aspect-square
                  overflow-hidden
                  rounded-lg
                  bg-[#f3f5f8]
                "
              >
                <img
                  src={image}
                  alt={`Media ${index + 1}`}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition
                    duration-300

                    hover:scale-105
                  "
                />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactMedia;