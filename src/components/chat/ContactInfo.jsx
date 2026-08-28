import { useEffect, useState } from "react";

import {
  X,
  Video,
  Phone,
  ChevronRight,
  Star,
  Bell,
  Flag,
  Trash2,
} from "lucide-react";

function ContactInfo({
  isOpen,
  onClose,
  contact,
  onStartVideoCall,
  onStartAudioCall,
  onOpenSharedContent,
  onOpenStarredMessages,
  isMuted = false,
  onToggleMute,
  onBlock,
  onDelete,
}) {
  const [mute, setMute] = useState(isMuted);

  useEffect(() => {
    setMute(isMuted);
  }, [isMuted]);

  if (!isOpen || !contact) {
    return null;
  }

  /* =====================================================
     MUTE
  ====================================================== */

  const handleMute = () => {
    setMute((previous) => !previous);

    if (onToggleMute) {
      onToggleMute();
    }
  };

  /* =====================================================
     AUDIO CALL
  ====================================================== */

  const handleAudioCall = () => {
    if (onStartAudioCall) {
      onStartAudioCall(contact);
    }
  };

  /* =====================================================
     VIDEO CALL
  ====================================================== */

  const handleVideoCall = () => {
    if (onStartVideoCall) {
      onStartVideoCall(contact);
    }
  };

  return (
    <>
      {/* =================================================
          MOBILE / TABLET BACKDROP
      ================================================== */}

      <div
        className="
          fixed
          inset-0
          z-[90]
          bg-black/20
          dark:bg-black/50
          xl:hidden
        "
        onClick={onClose}
      />

      {/* =================================================
          CONTACT INFO PANEL
      ================================================== */}

      <aside
        className="
          fixed
          inset-y-0
          right-0
          z-[100]

          flex
          w-full
          flex-col
          overflow-hidden

          border-l
          border-[#e5e7eb]
          dark:border-[#2d3745]

          bg-white
          dark:bg-[#18202d]

          shadow-2xl

          transition-colors
          duration-300

          sm:w-[400px]

          xl:static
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
            h-[72px]
            flex-shrink-0
            items-center
            gap-3

            border-b
            border-[#e5e7eb]
            dark:border-[#2d3745]

            px-4

            transition-colors
            duration-300

            min-[375px]:px-5
            sm:h-[76px]
          "
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact info"
            className="
              flex
              h-9
              w-9
              flex-shrink-0
              items-center
              justify-center
              rounded-full

              text-[#555b64]
              dark:text-[#c5ccd6]

              transition

              hover:bg-[#eef4fd]
              dark:hover:bg-white/10

              hover:text-[#5792f5]

              active:scale-95
            "
          >
            <X size={21} />
          </button>

          <h2
            className="
              text-[17px]
              font-bold

              text-[#111111]
              dark:text-white

              transition-colors
              duration-300

              sm:text-[18px]
            "
          >
            Contact info
          </h2>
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
            py-6

            contact-info-scrollbar

            min-[375px]:px-5
            sm:px-6
          "
        >
          {/* =================================================
              PROFILE
          ================================================== */}

          <div
            className="
              flex
              flex-col
              items-center
              text-center
            "
          >
            <div
              className="
                relative
                h-[104px]
                w-[104px]
                overflow-hidden
                rounded-full

                bg-[#edf1f7]
                dark:bg-[#2b3644]

                p-2

                min-[375px]:h-[112px]
                min-[375px]:w-[112px]

                sm:h-[120px]
                sm:w-[120px]
              "
            >
              {contact.avatar ? (
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="
                    h-full
                    w-full
                    rounded-full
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
                    rounded-full

                    bg-[#5792f5]

                    text-3xl
                    font-bold
                    text-white
                  "
                >
                  {contact.name
                    ?.charAt(0)
                    ?.toUpperCase() || "?"}
                </div>
              )}
            </div>

            <h3
              className="
                mt-4
                max-w-full
                truncate
                text-[20px]
                font-bold

                text-[#111111]
                dark:text-white

                transition-colors
                duration-300

                sm:text-[21px]
              "
            >
              {contact.name}
            </h3>

            <p
              className="
                mt-1
                truncate
                text-[13px]
                font-medium

                text-[#777d86]
                dark:text-[#9da8b7]

                transition-colors
                duration-300

                sm:text-[14px]
              "
            >
              {contact.phone || "+91 6265 081 928"}
            </p>
          </div>

          {/* =================================================
              AUDIO / VIDEO ACTIONS
          ================================================== */}

          <div
            className="
              mt-7
              flex
              justify-center
              gap-5

              min-[375px]:gap-7
              sm:gap-8
            "
          >
            {/* VIDEO */}

            <button
              type="button"
              onClick={handleVideoCall}
              aria-label={`Video call ${contact.name}`}
              className="
                flex
                w-[72px]
                flex-col
                items-center
                gap-2
                rounded-xl
                py-2

                text-[#5792f5]

                transition

                hover:bg-[#eef4fd]
                dark:hover:bg-white/10

                active:scale-95

                sm:w-20
              "
            >
              <span
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full

                  bg-[#eef4fd]
                  dark:bg-[#263344]

                  transition-colors
                  duration-300

                  sm:h-11
                  sm:w-11
                "
              >
                <Video
                  size={21}
                  strokeWidth={1.8}
                />
              </span>

              <span
                className="
                  text-xs
                  font-semibold

                  text-[#5792f5]
                "
              >
                Video
              </span>
            </button>

            {/* VOICE */}

            <button
              type="button"
              onClick={handleAudioCall}
              aria-label={`Voice call ${contact.name}`}
              className="
                flex
                w-[72px]
                flex-col
                items-center
                gap-2
                rounded-xl
                py-2

                text-[#5792f5]

                transition

                hover:bg-[#eef4fd]
                dark:hover:bg-white/10

                active:scale-95

                sm:w-20
              "
            >
              <span
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full

                  bg-[#eef4fd]
                  dark:bg-[#263344]

                  transition-colors
                  duration-300

                  sm:h-11
                  sm:w-11
                "
              >
                <Phone
                  size={21}
                  strokeWidth={1.8}
                />
              </span>

              <span
                className="
                  text-xs
                  font-semibold

                  text-[#5792f5]
                "
              >
                Voice
              </span>
            </button>
          </div>

          <hr
            className="
              my-6
              border-[#eef0f3]
              dark:border-[#2d3745]
            "
          />

          {/* =================================================
              ABOUT
          ================================================== */}

          <section>
            <p
              className="
                text-xs
                font-semibold
                text-[#9297a0]
                dark:text-[#8995a5]
              "
            >
              About
            </p>

            <p
              className="
                mt-2
                text-sm
                font-medium

                text-[#20242a]
                dark:text-[#d7dde6]
              "
            >
              Hi there, I am using
            </p>
          </section>

          <hr
            className="
              my-6
              border-[#eef0f3]
              dark:border-[#2d3745]
            "
          />

          {/* =================================================
              MEDIA
          ================================================== */}

          <button
            type="button"
            onClick={() =>
              onOpenSharedContent?.("media")
            }
            className="
              w-full
              text-left
              transition
              hover:opacity-80
            "
          >
            <div className="flex items-center justify-between">
              <span
                className="
                  text-sm
                  font-bold

                  text-[#111111]
                  dark:text-white
                "
              >
                Media, links and docs
              </span>

              <span
                className="
                  flex
                  items-center
                  gap-1
                  text-xs

                  text-[#888d95]
                  dark:text-[#9da8b7]
                "
              >
                201

                <ChevronRight size={17} />
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=200&q=80",
                "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=200&q=80",
                "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=200&q=80",
              ].map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt="Shared media"
                  className="
                    aspect-square
                    w-full
                    rounded-md
                    object-cover
                  "
                />
              ))}
            </div>
          </button>

          <hr
            className="
              my-6
              border-[#eef0f3]
              dark:border-[#2d3745]
            "
          />

          {/* =================================================
              STARRED
          ================================================== */}

          <button
            type="button"
            onClick={onOpenStarredMessages}
            className="
              flex
              w-full
              items-center
              justify-between
              rounded-lg
              py-2
              text-left
              transition

              hover:bg-[#f5f8fc]
              dark:hover:bg-white/5
            "
          >
            <span className="flex items-center gap-3">
              <Star
                size={20}
                strokeWidth={1.8}
                className="
                  text-[#555b64]
                  dark:text-[#b5becb]
                "
              />

              <span
                className="
                  text-sm
                  font-semibold

                  text-[#20242a]
                  dark:text-[#d7dde6]
                "
              >
                Starred Messages
              </span>
            </span>

            <ChevronRight
              size={18}
              className="
                text-[#8b9098]
                dark:text-[#8995a5]
              "
            />
          </button>

          <hr
            className="
              my-6
              border-[#eef0f3]
              dark:border-[#2d3745]
            "
          />

          {/* =================================================
              MUTE
          ================================================== */}

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-3">
              <Bell
                size={20}
                strokeWidth={1.8}
                className="
                  text-[#555b64]
                  dark:text-[#b5becb]
                "
              />

              <span
                className="
                  text-sm
                  font-semibold

                  text-[#20242a]
                  dark:text-[#d7dde6]
                "
              >
                Mute Notifications
              </span>
            </span>

            <button
              type="button"
              onClick={handleMute}
              aria-label="Mute notifications"
              className={`
                relative
                h-6
                w-11
                rounded-full
                transition-colors

                ${
                  mute
                    ? "bg-[#5792f5]"
                    : "bg-[#d9dee7] dark:bg-[#394555]"
                }
              `}
            >
              <span
                className={`
                  absolute
                  top-1
                  h-4
                  w-4
                  rounded-full
                  bg-white
                  shadow-sm
                  transition-transform

                  ${
                    mute
                      ? "translate-x-6"
                      : "translate-x-1"
                  }
                `}
              />
            </button>
          </div>

          <hr
            className="
              my-6
              border-[#eef0f3]
              dark:border-[#2d3745]
            "
          />

          {/* =================================================
              GROUPS
          ================================================== */}

          <section>
            <p
              className="
                text-sm
                font-bold

                text-[#111111]
                dark:text-white
              "
            >
              1 group in common
            </p>

            <div className="mt-4 flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                alt="Camel's Gang"
                className="
                  h-11
                  w-11
                  flex-shrink-0
                  rounded-full
                  object-cover
                "
              />

              <div className="min-w-0">
                <p
                  className="
                    truncate
                    text-sm
                    font-bold

                    text-[#20242a]
                    dark:text-[#d7dde6]
                  "
                >
                  Camel's Gang
                </p>

                <p
                  className="
                    mt-1
                    truncate
                    text-xs

                    text-[#858a92]
                    dark:text-[#8995a5]
                  "
                >
                  Owl, Parrot, Rabbit, You
                </p>
              </div>
            </div>
          </section>

          {/* =================================================
              BLOCK / DELETE
          ================================================== */}

          <div
            className="
              mt-8
              grid
              grid-cols-1
              gap-3
              pb-6

              min-[375px]:grid-cols-2
            "
          >
            <button
              type="button"
              onClick={onBlock}
              className="
                flex
                h-11
                items-center
                justify-center
                gap-2
                rounded-lg
                border
                border-[#5792f5]

                bg-white
                dark:bg-transparent

                text-sm
                font-semibold
                text-[#5792f5]

                transition

                hover:bg-[#eef4fd]
                dark:hover:bg-[#263344]

                active:scale-[0.98]
              "
            >
              <Flag size={17} />
              Block
            </button>

            <button
              type="button"
              onClick={onDelete}
              className="
                flex
                h-11
                items-center
                justify-center
                gap-2
                rounded-lg
                border
                border-[#5792f5]

                bg-white
                dark:bg-transparent

                text-sm
                font-semibold
                text-[#5792f5]

                transition

                hover:bg-[#eef4fd]
                dark:hover:bg-[#263344]

                active:scale-[0.98]
              "
            >
              <Trash2 size={17} />
              Delete
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default ContactInfo;