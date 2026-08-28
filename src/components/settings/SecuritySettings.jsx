import {
  ArrowLeft,
  Lock,
  MessageCircle,
  Phone,
  Link,
  MapPin,
  CircleDashed,
} from "lucide-react";

const securityFeatures = [
  {
    id: 1,
    icon: MessageCircle,
    label: "Text and voice messages",
  },
  {
    id: 2,
    icon: Phone,
    label: "Audio & Video Calls",
  },
  {
    id: 3,
    icon: Link,
    label: "Photos, videos & documents",
  },
  {
    id: 4,
    icon: MapPin,
    label: "Location Sharing",
  },
  {
    id: 5,
    icon: CircleDashed,
    label: "Status Updates",
  },
];

function SecuritySettings({ onBack }) {
  return (
    <div
      className="
        flex
        h-full
        min-h-0
        w-full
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
      ================================================= */}

      <header
        className="
          flex
          flex-shrink-0
          items-center
          gap-1
          px-4
          pb-4
          pt-4

          min-[360px]:px-5

          sm:px-6
          sm:pb-5
          sm:pt-5

          lg:px-7
        "
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to settings"
          className="
            flex
            h-9
            w-9
            flex-shrink-0
            items-center
            justify-center
            rounded-full

            text-[#555b63]
            dark:text-[#c4ccd7]

            transition-all
            duration-200

            hover:bg-white
            dark:hover:bg-[#293545]

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <ArrowLeft
            size={24}
            strokeWidth={1.8}
          />
        </button>

        <h1
          className="
            truncate
            text-[20px]
            font-extrabold
            tracking-[-0.4px]

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            min-[360px]:text-[21px]

            sm:text-[23px]
          "
        >
          Security
        </h1>
      </header>

      {/* =================================================
          SCROLLABLE SECURITY CONTENT
      ================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-x-hidden
          overflow-y-auto
          px-4
          pb-8

          min-[360px]:px-5

          sm:px-6

          lg:px-7

          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {/* =================================================
            SECURITY HERO
        ================================================= */}

        <div
          className="
            flex
            w-full
            flex-col
            items-center
            pt-2

            sm:pt-3
          "
        >
          {/* BLUE CIRCLE */}

          <div
            className="
              flex
              h-20
              w-20
              flex-shrink-0
              items-center
              justify-center
              rounded-full
              bg-[#5792f5]

              sm:h-24
              sm:w-24
            "
          >
            <Lock
              size={34}
              strokeWidth={1.8}
              className="
                text-white

                sm:h-10
                sm:w-10
              "
            />
          </div>
        </div>

        {/* =================================================
            TEXT BLOCK
        ================================================== */}

        <div
          className="
            mt-8
            w-full

            sm:mt-9
          "
        >
          <h2
            className="
              text-[15px]
              font-semibold
              leading-5

              text-[#55595f]
              dark:text-[#c4ccd7]

              transition-colors
              duration-300

              sm:text-[16px]
            "
          >
            Your Chats and calls are private
          </h2>

          <p
            className="
              mt-2
              max-w-[290px]
              text-[11px]
              leading-[16px]

              text-[#777c83]
              dark:text-[#9da8b7]

              transition-colors
              duration-300

              sm:max-w-[310px]
              sm:text-[12px]
              sm:leading-[17px]
            "
          >
            End-to-end encryption keeps your
            personal messages &amp; call between
            you and person you choose to
            communicate with. Not even talk can
            read or listen to them. This includes
            your
          </p>
        </div>

        {/* =================================================
            FEATURES
        ================================================== */}

        <div
          className="
            mt-7
            flex
            w-full
            flex-col
            gap-0

            sm:mt-8
          "
        >
          {securityFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="
                  flex
                  min-h-[46px]
                  items-center
                  gap-4
                "
              >
                <Icon
                  size={21}
                  strokeWidth={1.7}
                  className="
                    flex-shrink-0

                    text-[#666b72]
                    dark:text-[#aab4c2]

                    transition-colors
                    duration-300
                  "
                />

                <span
                  className="
                    min-w-0
                    text-[11px]
                    font-medium

                    text-[#666b72]
                    dark:text-[#aab4c2]

                    transition-colors
                    duration-300

                    sm:text-[12px]
                  "
                >
                  {feature.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SecuritySettings;