import {
  ArrowLeft,
  FileText,
} from "lucide-react";

function RequestAccountInfo({ onBack }) {
  return (
    <section
      className="
        flex
        h-full
        min-h-0
        flex-col
        overflow-hidden

        bg-[#f7f9fd]
        dark:bg-[#11161d]

        transition-colors
        duration-300
      "
    >
      {/* =================================================
          HEADER
      ================================================== */}

      <header
        className="
          flex
          h-[88px]
          shrink-0
          items-center
          gap-4
          px-5

          sm:px-6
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
            shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition-all
            duration-200

            hover:bg-[#edf1f7]
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ArrowLeft size={22} />
        </button>

        <h1
          className="
            truncate
            text-[18px]
            font-bold

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            sm:text-[20px]
          "
        >
          Request Account Info
        </h1>
      </header>

      {/* =================================================
          CONTENT
      ================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          px-5
          pb-8

          sm:px-6
          lg:px-8
        "
      >
        {/* =================================================
            ICON
        ================================================== */}

        <div
          className="
            flex
            justify-center
            pt-4

            sm:pt-6
          "
        >
          <div
            className="
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-[#5792f5]

              sm:h-[150px]
              sm:w-[150px]
            "
          >
            <FileText
              size={52}
              strokeWidth={1.5}
              className="
                text-white

                sm:h-[64px]
                sm:w-[64px]
              "
            />
          </div>
        </div>

        {/* =================================================
            REQUEST REPORT
        ================================================== */}

        <div
          className="
            mt-16

            sm:mt-20
          "
        >
          <div
            className="
              border-b

              border-[#bfc3c8]
              dark:border-[#364150]

              pb-4

              transition-colors
              duration-300
            "
          >
            <h2
              className="
                text-[15px]
                font-semibold

                text-[#555b63]
                dark:text-[#c4ccd7]

                transition-colors
                duration-300

                sm:text-[16px]
              "
            >
              Request Report
            </h2>
          </div>

          <p
            className="
              mt-8
              max-w-[360px]
              text-[12px]
              leading-[1.5]

              text-[#70757c]
              dark:text-[#9da8b7]

              transition-colors
              duration-300

              sm:text-[13px]
            "
          >
            Create a report of your Talk Account
            Information and settings, which you can
            access or port to another app. This report
            does not include your messages.
          </p>
        </div>
      </div>
    </section>
  );
}

export default RequestAccountInfo;