import { useEffect, useState } from "react";

import CallAvatars from "./CallAvatars";
import CallWave from "./CallWave";

function AudioCallModal({
  callStatus,
  chat,
  profile,
  onHangUp,
}) {
  const [seconds, setSeconds] = useState(0);

  /* =====================================================
     TIMER
  ====================================================== */

  useEffect(() => {
    if (callStatus !== "connected") {
      setSeconds(0);
      return;
    }

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [callStatus]);

  if (callStatus === "idle" || !chat) {
    return null;
  }

  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");

  const remainingSeconds = (seconds % 60)
    .toString()
    .padStart(2, "0");

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]

        flex
        items-start
        justify-center

        bg-white/50
        dark:bg-black/60

        px-3
        py-5

        backdrop-blur-sm

        transition-colors
        duration-300

        min-[375px]:px-4
        sm:px-6
        sm:py-8
        md:px-8
        md:py-5
        lg:py-5
      "
    >
      <section
        className="
          relative
          flex
          w-full
          max-w-[500px]
          flex-col
          items-center

          rounded-[25px]

          bg-white
          dark:bg-[#18202d]

          px-5
          py-8

          shadow-xl
          dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)]

          transition-colors
          duration-300

          min-[375px]:px-6
          sm:px-8
          sm:py-9
          md:px-10
          md:py-10
          lg:px-12
          lg:py-12
        "
      >
        {/* =================================================
            AVATARS
        ================================================== */}

        <div className="relative w-full">
          <CallAvatars
            chat={chat}
            profile={profile}
          />

          {callStatus === "connecting" && (
            <CallWave />
          )}
        </div>

        {/* =================================================
            PERSON NAME
        ================================================== */}

        <p
          className="
            mt-4
            text-[15px]
            font-semibold

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            sm:text-[16px]
          "
        >
          {chat.name}
        </p>

        {/* =================================================
            STATUS
        ================================================== */}

        <div
          className="
            mt-4
            flex
            min-h-[62px]
            flex-col
            items-center
            justify-center
            text-center

            sm:mt-5
          "
        >
          {callStatus === "connecting" ? (
            <h2
              className="
                text-[20px]
                font-bold
                tracking-[-0.3px]

                text-[#111111]
                dark:text-white

                transition-colors
                duration-300

                sm:text-[22px]
                md:text-[24px]
              "
            >
              Connecting...
            </h2>
          ) : (
            <>
              <p
                className="
                  text-[15px]
                  font-semibold
                  text-[#28c76f]

                  sm:text-[16px]
                "
              >
                Connected
              </p>

              <p
                className="
                  mt-2
                  text-[20px]
                  font-bold
                  tracking-[-0.3px]

                  text-[#111111]
                  dark:text-white

                  transition-colors
                  duration-300

                  sm:text-[22px]
                "
              >
                {minutes}:{remainingSeconds}
              </p>
            </>
          )}
        </div>

        {/* =================================================
            HANG UP
        ================================================== */}

        <button
          type="button"
          onClick={onHangUp}
          className="
            mt-5

            rounded-[6px]

            border
            border-[#ff7777]

            bg-white
            dark:bg-transparent

            px-4
            py-2

            text-[13px]
            font-semibold
            text-[#ff5f5f]

            transition-all
            duration-200

            hover:border-[#ff5f5f]
            hover:bg-[#fff4f4]
            dark:hover:bg-[#3a2528]

            active:scale-95

            sm:px-5
            sm:py-2.5
            sm:text-[14px]
          "
        >
          Hang Up
        </button>
      </section>
    </div>
  );
}

export default AudioCallModal;