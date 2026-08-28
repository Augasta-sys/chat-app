import { Fingerprint } from "lucide-react";

function Help({ onBack }) {
  const helpItems = [
    "Help Center",
    "Contact Us",
    "Licenses",
    "Terms and Privacy Policy",
  ];

  return (
    <section
      className="
        flex
        h-full
        min-h-0
        w-full
        min-w-0
        flex-col
        overflow-hidden
        font-[Manrope]

        bg-[#f5f7fc]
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
          h-[64px]
          shrink-0
          items-center
          gap-3
          px-4

          min-[360px]:px-5

          sm:h-[70px]
          sm:px-6

          lg:h-[76px]
          lg:px-8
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

            text-[#555a61]
            dark:text-[#c4ccd7]

            transition-all
            duration-200

            hover:bg-[#e9edf5]
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <span
            className="
              -mt-1
              text-[29px]
              font-light
              leading-none
            "
          >
            ‹
          </span>
        </button>

        <h1
          className="
            truncate
            text-[20px]
            font-bold
            leading-none

            text-[#111317]
            dark:text-white

            transition-colors
            duration-300

            min-[360px]:text-[21px]

            sm:text-[22px]
          "
        >
          Help
        </h1>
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
          px-4
          pb-6

          [scrollbar-width:none]
          [-ms-overflow-style:none]
          [&::-webkit-scrollbar]:hidden

          min-[360px]:px-5

          sm:px-6
          sm:pb-8

          lg:px-8
          xl:px-10
        "
      >
        {/* =================================================
            HERO
        ================================================== */}

        <div
          className="
            flex
            flex-col
            items-center
            pt-5

            min-[360px]:pt-6

            sm:pt-7

            lg:pt-8
          "
        >
          <div
            className="
              flex
              h-20
              w-20
              shrink-0
              items-center
              justify-center
              rounded-full
              bg-[#5792f5]

              min-[360px]:h-[88px]
              min-[360px]:w-[88px]

              sm:h-24
              sm:w-24
            "
          >
            <Fingerprint
              size={48}
              strokeWidth={1.7}
              className="
                text-white

                min-[360px]:h-14
                min-[360px]:w-14

                sm:h-[58px]
                sm:w-[58px]
              "
            />
          </div>
        </div>

        {/* =================================================
            HELP MENU
        ================================================== */}

        <div
          className="
            mt-8
            w-full

            min-[360px]:mt-9

            sm:mt-10

            lg:mt-12
          "
        >
          {helpItems.map((item, index) => (
            <button
              key={item}
              type="button"
              className={`
                flex
                min-h-[58px]
                w-full
                items-center
                border-b
                text-left
                text-[13px]
                font-semibold

                border-[#c9cdd3]
                dark:border-[#364150]

                text-[#55595f]
                dark:text-[#c4ccd7]

                transition-all
                duration-200

                hover:bg-[#eef2f8]
                dark:hover:bg-[#202b39]

                hover:text-[#5792f5]

                active:bg-[#e7ecf5]
                dark:active:bg-[#263343]

                min-[360px]:min-h-[60px]
                min-[360px]:text-[14px]

                sm:min-h-[64px]

                ${
                  index === helpItems.length - 1
                    ? "border-b-0"
                    : ""
                }
              `}
            >
              <span className="min-w-0 truncate">
                {item}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Help;