import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Download,
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  Link as LinkIcon,
} from "lucide-react";

const MEDIA_IMAGES = [
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
];

const LINKS = [
  {
    url: "https://codingmonk.in/blogs",
    domain: "codingmonk.in",
  },
  {
    url: "https://codingmonk.in/blogs",
    domain: "codingmonk.in",
  },
  {
    url: "https://codingmonk.in/blogs",
    domain: "codingmonk.in",
  },
  {
    url: "https://codingmonk.in/blogs",
    domain: "codingmonk.in",
  },
];

const DOCUMENTS = [
  {
    name: "Booked Ticket",
    type: "pdf",
  },
  {
    name: "Invoice 22 Oct",
    type: "image",
  },
  {
    name: "Sales Report",
    type: "excel",
  },
];

function SharedMediaPanel({
  isOpen,
  onBack,
  initialTab = "media",
}) {
  const [activeTab, setActiveTab] =
    useState(initialTab);

  /* =====================================================
     SYNCHRONIZE TAB
  ====================================================== */

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* =================================================
          MOBILE / TABLET BACKDROP
      ================================================== */}

      <div
        className="
          fixed
          inset-0
          z-40

          bg-black/20
          dark:bg-black/60

          backdrop-blur-[1px]

          transition-colors
          duration-300

          xl:hidden
        "
      />

      {/* =================================================
          PANEL
      ================================================== */}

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
          dark:border-[#2d3745]

          bg-white
          dark:bg-[#18202d]

          shadow-2xl
          dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)]

          transition-colors
          duration-300

          sm:w-[400px]

          xl:relative
          xl:z-auto
          xl:w-[350px]
          xl:flex-shrink-0
          xl:shadow-none
        "
      >
        {/* =================================================
            HEADER
        ================================================== */}

        <header
          className="
            flex
            flex-shrink-0
            flex-col

            border-b
            border-gray-200
            dark:border-[#2d3745]

            bg-white
            dark:bg-[#18202d]

            transition-colors
            duration-300
          "
        >
          {/* TOP */}

          <div
            className="
              flex
              h-[72px]
              items-center
              gap-3
              px-5
            "
          >
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              className="
                flex
                h-9
                w-9
                flex-shrink-0
                items-center
                justify-center
                rounded-full

                text-gray-500
                dark:text-[#b8c1cd]

                transition

                hover:bg-gray-100
                dark:hover:bg-white/10

                hover:text-gray-900
                dark:hover:text-white

                active:scale-95
              "
            >
              <ArrowLeft
                size={21}
                strokeWidth={1.8}
              />
            </button>
          </div>

          {/* =================================================
              TABS
          ================================================== */}

          <div
            className="
              grid
              grid-cols-3
              px-4
            "
          >
            {[
              {
                id: "media",
                label: "Media",
              },
              {
                id: "links",
                label: "Links",
              },
              {
                id: "docs",
                label: "Docs",
              },
            ].map((tab) => {
              const active =
                activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveTab(tab.id)
                  }
                  className={`
                    relative
                    flex
                    h-12
                    items-center
                    justify-center

                    text-[14px]
                    font-medium

                    transition-colors
                    duration-200

                    ${
                      active
                        ? "text-[#5792f5]"
                        : "text-gray-900 dark:text-[#c8d0db] hover:text-[#5792f5]"
                    }

                    after:absolute
                    after:bottom-0
                    after:left-1/2
                    after:h-[2px]
                    after:-translate-x-1/2
                    after:transition-all

                    ${
                      active
                        ? "after:w-[58px] after:bg-[#5792f5]"
                        : "after:w-0"
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* =================================================
            SCROLLABLE CONTENT
        ================================================== */}

        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overflow-x-hidden

            px-5
            py-6

            chat-message-scrollbar
          "
        >
          {/* =================================================
              DATE
          ================================================== */}

          <p
            className="
              mb-5
              text-xs
              font-medium

              text-gray-500
              dark:text-[#8995a5]
            "
          >
            27th Oct 22
          </p>

          {/* =================================================
              MEDIA
          ================================================== */}

          {activeTab === "media" && (
            <div
              className="
                grid
                grid-cols-3
                gap-2
              "
            >
              {MEDIA_IMAGES.map(
                (image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    className="
                      aspect-square
                      overflow-hidden
                      rounded-md

                      bg-gray-100
                      dark:bg-[#263344]

                      transition

                      hover:opacity-90
                      active:scale-[0.98]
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
                        duration-200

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
          ================================================== */}

          {activeTab === "links" && (
            <div
              className="
                flex
                flex-col
                gap-4
              "
            >
              {LINKS.map(
                (link, index) => (
                  <a
                    key={`${link.url}-${index}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      min-w-0
                      items-center
                      gap-3

                      rounded-xl

                      border
                      border-gray-100
                      dark:border-[#303b4a]

                      bg-[#f8f9fb]
                      dark:bg-[#202b39]

                      p-3

                      shadow-sm
                      dark:shadow-none

                      transition-colors
                      duration-200

                      hover:bg-gray-50
                      dark:hover:bg-[#263344]
                    "
                  >
                    {/* LINK ICON */}

                    <span
                      className="
                        flex
                        h-[68px]
                        w-[68px]
                        flex-shrink-0
                        items-center
                        justify-center
                        rounded-lg

                        bg-[#dedede]
                        dark:bg-[#303b49]
                      "
                    >
                      <LinkIcon
                        size={27}
                        strokeWidth={1.8}
                        className="
                          text-gray-900
                          dark:text-[#d1d8e2]
                        "
                      />
                    </span>

                    {/* LINK CONTENT */}

                    <div
                      className="
                        min-w-0
                        flex-1
                      "
                    >
                      <p
                        className="
                          truncate
                          text-[12px]
                          font-medium

                          text-gray-900
                          dark:text-[#d7dde6]
                        "
                      >
                        {link.url}
                      </p>

                      <p
                        className="
                          mt-2
                          text-[12px]
                          font-medium
                          text-[#5792f5]
                        "
                      >
                        {link.domain}
                      </p>
                    </div>
                  </a>
                )
              )}
            </div>
          )}

          {/* =================================================
              DOCS
          ================================================== */}

          {activeTab === "docs" && (
            <div
              className="
                flex
                flex-col
                gap-4
              "
            >
              {DOCUMENTS.map(
                (document) => (
                  <div
                    key={document.name}
                    className="
                      overflow-hidden
                      rounded-xl

                      border
                      border-gray-100
                      dark:border-[#303b4a]

                      bg-white
                      dark:bg-[#202b39]

                      shadow-sm
                      dark:shadow-none
                    "
                  >
                    {/* DOCUMENT PREVIEW */}

                    <div
                      className="
                        flex
                        h-[155px]
                        items-center
                        justify-center

                        bg-[#d9d9d9]
                        dark:bg-[#303b49]
                      "
                    >
                      <FileText
                        size={42}
                        className="
                          text-gray-400
                          dark:text-[#697586]
                        "
                      />
                    </div>

                    {/* DOCUMENT FOOTER */}

                    <div
                      className="
                        flex
                        h-[58px]
                        items-center
                        justify-between
                        gap-3
                        px-3
                      "
                    >
                      {/* LEFT */}

                      <div
                        className="
                          flex
                          min-w-0
                          items-center
                          gap-3
                        "
                      >
                        {/* FILE TYPE */}

                        <DocumentIcon
                          type={document.type}
                        />

                        <span
                          className="
                            truncate
                            text-[12px]
                            font-medium

                            text-gray-900
                            dark:text-[#d7dde6]
                          "
                        >
                          {document.name}
                        </span>
                      </div>

                      {/* DOWNLOAD */}

                      <button
                        type="button"
                        aria-label={`Download ${document.name}`}
                        className="
                          flex
                          h-8
                          w-8
                          flex-shrink-0
                          items-center
                          justify-center
                          rounded-full

                          text-gray-800
                          dark:text-[#c5ced9]

                          transition

                          hover:bg-gray-100
                          dark:hover:bg-white/10

                          hover:text-[#5792f5]
                        "
                      >
                        <Download
                          size={20}
                          strokeWidth={1.8}
                        />
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

/* =====================================================
   DOCUMENT ICON
===================================================== */

function DocumentIcon({ type }) {
  if (type === "pdf") {
    return (
      <span
        className="
          flex
          h-8
          w-8
          flex-shrink-0
          items-center
          justify-center
          rounded-md

          bg-[#dff5ff]
          dark:bg-[#203b48]

          text-[9px]
          font-bold
          text-[#20a9df]
        "
      >
        PDF
      </span>
    );
  }

  if (type === "excel") {
    return (
      <span
        className="
          flex
          h-8
          w-8
          flex-shrink-0
          items-center
          justify-center
          rounded-md

          bg-[#e5f5e8]
          dark:bg-[#213b2a]
        "
      >
        <FileSpreadsheet
          size={20}
          className="text-[#39a852]"
        />
      </span>
    );
  }

  return (
    <span
      className="
        flex
        h-8
        w-8
        flex-shrink-0
        items-center
        justify-center
        rounded-md

        bg-[#e9f6ff]
        dark:bg-[#203b48]
      "
    >
      <ImageIcon
        size={20}
        className="text-[#28aeea]"
      />
    </span>
  );
}

export default SharedMediaPanel;