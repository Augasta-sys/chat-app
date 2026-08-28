import {
  ArrowLeft,
  Download,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
} from "lucide-react";

const mediaImages = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=400&q=80",
];

function SharedContentPanel({
  isOpen,
  type,
  onBack,
}) {
  if (!isOpen || !type) {
    return null;
  }

  const title =
    type === "media"
      ? "Media"
      : type === "links"
        ? "Links"
        : "Docs";

  return (
    <>
      {/* MOBILE BACKDROP */}

      <div
        className="
          fixed
          inset-0
          z-40
          bg-black/20
          xl:hidden
        "
      />

      <aside
        className="
          fixed
          inset-y-0
          right-0
          z-50
          flex
          w-full
          flex-col
          overflow-hidden
          border-l
          border-gray-200
          bg-white
          shadow-2xl

          sm:w-[400px]

          xl:relative
          xl:w-[350px]
          xl:flex-shrink-0
          xl:shadow-none
        "
      >
        {/* HEADER */}

        <header
          className="
            flex
            h-[90px]
            flex-shrink-0
            items-center
            gap-3
            border-b
            border-gray-200
            px-5
          "
        >
          <button
            type="button"
            onClick={onBack}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              text-gray-500
              hover:bg-gray-100
            "
          >
            <ArrowLeft size={20} />
          </button>

          <h2
            className="
              text-[16px]
              font-semibold
              text-gray-700
            "
          >
            {title}
          </h2>
        </header>

        {/* CONTENT */}

        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
            p-5
            [scrollbar-width:thin]
          "
        >
          {/* =================================================
              MEDIA
          ================================================= */}

          {type === "media" && (
            <div className="grid grid-cols-3 gap-3">
              {mediaImages.map(
                (image, index) => (
                  <button
                    key={image}
                    type="button"
                    className="
                      aspect-square
                      overflow-hidden
                      rounded-lg
                      bg-gray-100
                    "
                  >
                    <img
                      src={image}
                      alt={`Shared media ${index + 1}`}
                      className="
                        h-full
                        w-full
                        object-cover
                        transition
                        hover:scale-105
                      "
                    />
                  </button>
                )
              )}
            </div>
          )}

          {/* =================================================
              LINKS
          ================================================= */}

          {type === "links" && (
            <div className="space-y-4">
              {[
                "https://codingmonk.in/blogs",
                "https://codingmonk.in/blogs",
                "https://codingmonk.in/blogs",
              ].map((url, index) => (
                <a
                  key={`${url}-${index}`}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    flex
                    items-center
                    gap-4
                    rounded-xl
                    border
                    border-gray-100
                    bg-white
                    p-4
                    shadow-sm
                    transition
                    hover:bg-gray-50
                  "
                >
                  <span
                    className="
                      flex
                      h-14
                      w-14
                      flex-shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      bg-gray-100
                    "
                  >
                    <LinkIcon size={25} />
                  </span>

                  <div className="min-w-0">
                    <p
                      className="
                        truncate
                        text-sm
                        font-medium
                        text-gray-900
                      "
                    >
                      {url}
                    </p>

                    <p
                      className="
                        mt-1
                        text-xs
                        text-[#5792f5]
                      "
                    >
                      codingmonk.in
                    </p>
                  </div>
                </a>
              ))}
            </div>
          )}

          {/* =================================================
              DOCS
          ================================================= */}

          {type === "docs" && (
            <div className="space-y-4">
              {[
                "Booked Ticket",
                "Invoice 22 Oct",
                "Sales Report",
              ].map((name) => (
                <div
                  key={name}
                  className="
                    rounded-xl
                    border
                    border-gray-100
                    bg-white
                    p-4
                    shadow-sm
                  "
                >
                  <div
                    className="
                      flex
                      h-32
                      items-center
                      justify-center
                      rounded-lg
                      bg-gray-200
                    "
                  >
                    <FileText
                      size={42}
                      className="text-gray-400"
                    />
                  </div>

                  <div
                    className="
                      mt-4
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-lg
                          bg-blue-50
                        "
                      >
                        <FileText
                          size={18}
                          className="text-[#5792f5]"
                        />
                      </span>

                      <span
                        className="
                          text-sm
                          font-medium
                          text-gray-800
                        "
                      >
                        {name}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label={`Download ${name}`}
                      className="
                        text-gray-700
                        hover:text-[#5792f5]
                      "
                    >
                      <Download size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

export default SharedContentPanel;