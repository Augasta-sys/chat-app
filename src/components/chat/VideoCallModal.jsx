import { PhoneOff } from "lucide-react";
import { useProfile } from "../../context/ProfileContext";

function VideoCallModal({
  isVideoCallActive,
  chat,
  onHangUp,
}) {
  const { profile } = useProfile();

  if (!isVideoCallActive || !chat) {
    return null;
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]

        flex
        items-center
        justify-center

        bg-black/30
        dark:bg-black/60

        px-3
        py-4

        backdrop-blur-sm

        transition-colors
        duration-300

        min-[375px]:px-4
        sm:px-5
        md:px-6
        lg:px-8
        xl:px-10
        2xl:px-12
      "
    >
      {/* =================================================
          VIDEO CALL CONTAINER
      ================================================== */}

      <section
        className="
          relative

          h-[48vh]
          max-h-[480px]
          min-h-[300px]

          w-full
          max-w-[360px]

          overflow-hidden
          rounded-2xl

          bg-black

          shadow-2xl

          sm:h-[52vh]
          sm:max-h-[500px]
          sm:max-w-[420px]

          md:h-[55vh]
          md:max-h-[520px]
          md:max-w-[460px]

          lg:h-[58vh]
          lg:max-h-[540px]
          lg:max-w-[500px]

          xl:max-h-[560px]
          xl:max-w-[540px]

          2xl:max-h-[580px]
          2xl:max-w-[560px]
        "
      >
        {/* =================================================
            OTHER PERSON
            LARGE CENTER IMAGE
        ================================================== */}

        {chat.avatar ? (
          <img
            src={chat.avatar}
            alt={`Video call with ${chat.name}`}
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
            "
          />
        ) : (
          <div
            className="
              absolute
              inset-0

              flex
              items-center
              justify-center

              bg-[#5792f5]

              text-7xl
              font-bold
              text-white

              sm:text-8xl
            "
          >
            {chat.name
              ?.charAt(0)
              ?.toUpperCase()}
          </div>
        )}

        {/* =================================================
            DARK OVERLAY
        ================================================== */}

        <div
          className="
            absolute
            inset-0

            bg-gradient-to-b
            from-black/20
            via-transparent
            to-black/70
          "
        />

        {/* =================================================
            PERSON NAME
        ================================================== */}

        <div
          className="
            absolute
            left-3
            top-3
            z-20

            max-w-[55%]
            truncate

            rounded-full
            bg-black/40

            px-3
            py-1.5

            text-[11px]
            font-semibold
            text-white

            backdrop-blur-md

            min-[375px]:left-4
            min-[375px]:top-4

            sm:px-4
            sm:py-2
            sm:text-[13px]

            md:text-[14px]
          "
        >
          {chat.name}
        </div>

        {/* =================================================
            YOUR PROFILE
            TOP RIGHT
        ================================================== */}

        <div
          className="
            absolute
            right-3
            top-3
            z-30

            h-[70px]
            w-[55px]

            overflow-hidden
            rounded-lg

            border-2
            border-white/90

            bg-[#5792f5]

            shadow-xl

            min-[375px]:right-4
            min-[375px]:top-4
            min-[375px]:h-[78px]
            min-[375px]:w-[62px]

            sm:h-[90px]
            sm:w-[72px]

            md:h-[105px]
            md:w-[84px]

            lg:h-[115px]
            lg:w-[92px]

            xl:h-[125px]
            xl:w-[100px]
          "
        >
          {profile?.image ? (
            <img
              src={profile.image}
              alt="Your profile"
              className="
                h-full
                w-full
                object-cover
              "
            />
          ) : (
            <div
              className="
                flex
                h-full
                w-full
                items-center
                justify-center

                text-2xl
                font-bold
                text-white

                sm:text-3xl
              "
            >
              {profile?.name
                ?.charAt(0)
                ?.toUpperCase() || "Y"}
            </div>
          )}
        </div>

        {/* =================================================
            HANG UP
        ================================================== */}

        <button
          type="button"
          onClick={onHangUp}
          aria-label={`End video call with ${chat.name}`}
          className="
            absolute
            bottom-4
            left-1/2
            z-30

            flex
            -translate-x-1/2
            items-center
            justify-center
            gap-1.5
            whitespace-nowrap

            rounded-full

            bg-red-500

            px-5
            py-2

            text-[12px]
            font-semibold
            text-white

            shadow-xl

            transition

            hover:bg-red-600
            active:scale-95

            min-[375px]:bottom-5
            min-[375px]:px-6
            min-[375px]:py-2.5

            sm:bottom-6
            sm:gap-2
            sm:px-7
            sm:py-3
            sm:text-sm
          "
        >
          <PhoneOff
            size={16}
            strokeWidth={2}
            className="sm:h-[18px] sm:w-[18px]"
          />

          Hang Up
        </button>
      </section>
    </div>
  );
}

export default VideoCallModal;