import {
  ArrowLeft,
  Download,
  FileImage,
} from "lucide-react";

function StarredMessagesPanel({
  isOpen,
  onBack,
  messages = [],
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* MOBILE / TABLET BACKDROP */}

      <div
        className="
          fixed
          inset-0
          z-40

          bg-black/20
          dark:bg-black/60

          backdrop-blur-[1px]

          xl:hidden
        "
        onClick={onBack}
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
        {/* =====================================================
            HEADER
        ====================================================== */}

        <header
          className="
            flex
            h-[90px]
            flex-shrink-0
            items-center
            gap-3

            border-b
            border-gray-200
            dark:border-[#2d3745]

            bg-white
            dark:bg-[#18202d]

            px-5

            transition-colors
            duration-300
          "
        >
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to contact info"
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
              size={20}
              strokeWidth={1.8}
            />
          </button>

          <h2
            className="
              text-[16px]
              font-semibold

              text-gray-700
              dark:text-white

              transition-colors
              duration-300
            "
          >
            Starred Messages
          </h2>
        </header>

        {/* =====================================================
            SCROLLABLE CONTENT
        ====================================================== */}

        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overflow-x-hidden

            px-5
            py-7

            chat-message-scrollbar
          "
        >
          {/* DATE */}

          <p
            className="
              mb-6
              text-xs
              font-medium

              text-gray-500
              dark:text-[#8995a5]
            "
          >
            27th Oct 22
          </p>

          {/* =================================================
              MESSAGE FEED
          ================================================= */}

          <div className="flex flex-col gap-7">
            {/* =================================================
                INCOMING MESSAGE
            ================================================= */}

            <div className="flex items-end gap-2">
              <div
                className="
                  max-w-[80%]

                  rounded-[15px]

                  bg-[#f5f6f8]
                  dark:bg-[#263344]

                  px-4
                  py-3

                  transition-colors
                  duration-300
                "
              >
                <p
                  className="
                    text-[13px]
                    leading-5

                    text-gray-700
                    dark:text-[#d7dde6]
                  "
                >
                  Hi 👋, How are ya ?
                </p>
              </div>

              <span
                className="
                  mb-1
                  whitespace-nowrap
                  text-[10px]

                  text-gray-400
                  dark:text-[#7f8b9b]
                "
              >
                0:12
              </span>
            </div>

            {/* =================================================
                OUTGOING MESSAGE
            ================================================= */}

            <div className="flex items-end justify-end gap-2">
              <span
                className="
                  mb-1
                  whitespace-nowrap
                  text-[10px]

                  text-gray-400
                  dark:text-[#7f8b9b]
                "
              >
                8:17
              </span>

              <div
                className="
                  max-w-[80%]
                  rounded-[15px]

                  bg-[#5792f5]

                  px-4
                  py-3
                "
              >
                <p
                  className="
                    text-[13px]
                    leading-5
                    text-white
                  "
                >
                  Hi 👋 Panda, not bad, u ?
                </p>
              </div>
            </div>

            {/* =================================================
                OUTGOING MESSAGE
            ================================================= */}

            <div className="flex items-end justify-end gap-2">
              <span
                className="
                  mb-1
                  whitespace-nowrap
                  text-[10px]

                  text-gray-400
                  dark:text-[#7f8b9b]
                "
              >
                11:12
              </span>

              <div
                className="
                  max-w-[80%]
                  rounded-[15px]

                  bg-[#5792f5]

                  px-4
                  py-3
                "
              >
                <p
                  className="
                    text-[13px]
                    leading-5
                    text-white
                  "
                >
                  Can you send it as file ?
                </p>
              </div>
            </div>

            {/* =================================================
                FILE
            ================================================= */}

            <div className="flex items-end gap-2">
              <div
                className="
                  flex
                  min-w-0
                  max-w-[85%]
                  flex-1
                  items-center
                  gap-3

                  rounded-[15px]

                  bg-white
                  dark:bg-[#202b39]

                  px-4
                  py-3

                  shadow-sm
                  dark:shadow-none

                  ring-1
                  ring-gray-100
                  dark:ring-[#303b4a]

                  transition-colors
                  duration-300
                "
              >
                <span
                  className="
                    flex
                    h-11
                    w-11
                    flex-shrink-0
                    items-center
                    justify-center
                    rounded-xl

                    bg-gray-50
                    dark:bg-[#2b3644]
                  "
                >
                  <FileImage
                    size={25}
                    strokeWidth={1.6}
                    className="
                      text-gray-500
                      dark:text-[#aeb8c5]
                    "
                  />
                </span>

                <span
                  className="
                    min-w-0
                    flex-1
                    truncate
                    text-[13px]
                    font-medium

                    text-gray-700
                    dark:text-[#d7dde6]
                  "
                >
                  Abstract.png
                </span>

                <button
                  type="button"
                  aria-label="Download Abstract.png"
                  className="
                    flex
                    h-8
                    w-8
                    flex-shrink-0
                    items-center
                    justify-center
                    rounded-full

                    text-gray-700
                    dark:text-[#c5ced9]

                    transition

                    hover:bg-gray-100
                    dark:hover:bg-white/10

                    hover:text-[#5792f5]
                  "
                >
                  <Download
                    size={19}
                    strokeWidth={1.8}
                  />
                </button>
              </div>

              <span
                className="
                  mb-1
                  whitespace-nowrap
                  text-[10px]

                  text-gray-400
                  dark:text-[#7f8b9b]
                "
              >
                11:25
              </span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default StarredMessagesPanel;