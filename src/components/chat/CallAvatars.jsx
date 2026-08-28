function CallAvatars({ chat, profile }) {
  if (!chat) return null;

  return (
    <div
      className="
        flex
        items-start
        justify-center
        gap-5
        min-[375px]:gap-7
        sm:gap-10
        md:gap-12
      "
    >
      {/* OTHER PERSON */}

      <div className="flex flex-col items-center">
        <div
          className="
            flex
            h-[115px]
            w-[115px]
            items-center
            justify-center
            overflow-hidden
            rounded-full
            border
            border-[#eeeeee]
            bg-[#fafafa]

            min-[375px]:h-[130px]
            min-[375px]:w-[130px]

            sm:h-[150px]
            sm:w-[150px]
          "
        >
          {chat.avatar ? (
            <img
              src={chat.avatar}
              alt={chat.name}
              className="
                h-full
                w-full
                rounded-full
                object-cover
              "
            />
          ) : (
            <span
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
              {chat.name
                ?.charAt(0)
                ?.toUpperCase()}
            </span>
          )}
        </div>

        <p
          className="
            mt-2
            text-[14px]
            font-semibold
            text-[#111111]

            sm:text-[15px]
          "
        >
          {chat.name}
        </p>
      </div>

      {/* =================================================
          YOUR PROFILE
      ================================================== */}

      <div className="flex flex-col items-center">
        <div
          className="
            flex
            h-[115px]
            w-[115px]
            items-center
            justify-center
            overflow-hidden
            rounded-full
            border
            border-[#eeeeee]
            bg-[#fafafa]

            min-[375px]:h-[130px]
            min-[375px]:w-[130px]

            sm:h-[150px]
            sm:w-[150px]
          "
        >
          {profile?.image ? (
            <img
              src={profile.image}
              alt={profile.name || "Your profile"}
              className="
                h-full
                w-full
                rounded-full
                object-cover
              "
            />
          ) : profile?.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.name || "Your profile"}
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
              {profile?.name
                ?.charAt(0)
                ?.toUpperCase() || "Y"}
            </div>
          )}
        </div>

        <p
          className="
            mt-2
            text-[14px]
            font-semibold
            text-[#111111]

            sm:text-[15px]
          "
        >
          {profile?.name || "You"}
        </p>
      </div>
    </div>
  );
}

export default CallAvatars;