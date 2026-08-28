import {
  Download,
  Image as ImageIcon,
} from "lucide-react";

function FileMessage({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="flex w-full justify-start">
      <div className="max-w-full">
        {/* =================================================
            FILE CARD
        ================================================== */}

        <div
          className="
            flex
            h-[64px]
            w-[265px]
            max-w-full
            items-center
            gap-4

            rounded-[15px]

            bg-white
            dark:bg-[#202a36]

            px-4

            shadow-sm
            dark:shadow-[0_2px_8px_rgba(0,0,0,0.18)]

            transition-colors
            duration-300
          "
        >
          {/* =================================================
              FILE ICON
          ================================================== */}

          <div
            className="
              flex
              h-[42px]
              w-[42px]
              flex-shrink-0
              items-center
              justify-center
              rounded-[10px]

              bg-[#f7f7f8]
              dark:bg-[#2b3644]

              transition-colors
              duration-300
            "
          >
            <ImageIcon
              size={25}
              strokeWidth={1.7}
              className="
                text-[#777b82]
                dark:text-[#aeb8c6]

                transition-colors
                duration-300
              "
            />
          </div>

          {/* =================================================
              FILE NAME
          ================================================== */}

          <span
            className="
              min-w-0
              flex-1
              truncate

              text-[14px]
              font-medium

              text-[#666b72]
              dark:text-[#d3d9e2]

              transition-colors
              duration-300
            "
          >
            {message.fileName}
          </span>

          {/* =================================================
              DOWNLOAD
          ================================================== */}

          <button
            type="button"
            aria-label="Download file"
            className="
              flex
              h-9
              w-9
              flex-shrink-0
              items-center
              justify-center
              rounded-full

              text-[#111111]
              dark:text-[#e3e8ef]

              transition-all
              duration-200

              hover:bg-[#eaf2ff]
              dark:hover:bg-white/10

              hover:text-[#5792f5]
              dark:hover:text-[#79a8ff]

              active:scale-90
            "
          >
            <Download
              size={22}
              strokeWidth={2}
            />
          </button>
        </div>

        {/* =================================================
            TIME
        ================================================== */}

        <p
          className="
            mt-1
            text-[11px]
            font-medium

            text-[#777b82]
            dark:text-[#8995a5]

            transition-colors
            duration-300
          "
        >
          {message.time}
        </p>
      </div>
    </div>
  );
}

export default FileMessage;