import { CheckCheck } from "lucide-react";

function MessageBubble({ message }) {
  if (!message) {
    return null;
  }

  const isSent = message.type === "sent";

  return (
    <div
      className={`
        flex
        w-full
        items-end
        gap-2

        ${isSent ? "justify-end" : "justify-start"}
      `}
    >
      {/* =================================================
          RECEIVED MESSAGE
      ================================================== */}

      {!isSent && (
        <div
          className="
            max-w-[80%]

            sm:max-w-[70%]

            md:max-w-[65%]
          "
        >
          <div
            className="
              rounded-[16px]
              rounded-bl-[4px]

              bg-white
              dark:bg-[#202a36]

              px-4
              py-3

              shadow-sm
              dark:shadow-[0_2px_8px_rgba(0,0,0,0.18)]

              transition-colors
              duration-300
            "
          >
            <p
              className="
                break-words
                text-[13px]
                font-medium
                leading-5

                text-[#454a51]
                dark:text-[#e1e6ed]

                sm:text-[14px]

                transition-colors
                duration-300
              "
            >
              {message.text}
            </p>
          </div>

          {/* Time */}

          <div
            className="
              mt-1
              px-1
              text-[10px]
              font-medium

              text-[#9297a0]
              dark:text-[#8995a5]

              transition-colors
              duration-300
            "
          >
            {message.time}
          </div>
        </div>
      )}

      {/* =================================================
          SENT MESSAGE
      ================================================== */}

      {isSent && (
        <div
          className="
            flex
            max-w-[80%]
            flex-col
            items-end

            sm:max-w-[70%]

            md:max-w-[65%]
          "
        >
          <div
            className="
              rounded-[16px]
              rounded-br-[4px]

              bg-[#5792f5]

              px-4
              py-3

              shadow-sm
              dark:shadow-[0_2px_8px_rgba(0,0,0,0.25)]
            "
          >
            <p
              className="
                break-words
                text-[13px]
                font-medium
                leading-5
                text-white

                sm:text-[14px]
              "
            >
              {message.text}
            </p>
          </div>

          {/* Time + Read status */}

          <div
            className="
              mt-1
              flex
              items-center
              gap-1
              px-1
              text-[10px]
              font-medium

              text-[#9297a0]
              dark:text-[#8995a5]

              transition-colors
              duration-300
            "
          >
            <span>
              {message.time}
            </span>

            <CheckCheck
              size={13}
              strokeWidth={2}
              className="
                text-[#5792f5]
                dark:text-[#79a8ff]
              "
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MessageBubble;