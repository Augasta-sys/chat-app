import {
  ArrowLeft,
  Edit3,
  Plus,
} from "lucide-react";

function StatusRing({ children, seen }) {
  return (
    <div
      className={`
        rounded-full
        p-[3px]

        ${
          seen
            ? "border border-[#58d95c]"
            : "border-2 border-dashed border-[#63d65d]"
        }
      `}
    >
      {children}
    </div>
  );
}

function UpdatesList({
  statuses = [],
  onOpenStatus,
  onEditStatus,
  onUploadStatus,
}) {
  /*
   * =========================================================
   * SEPARATE OWN STATUS AND OTHER STATUSES
   * =========================================================
   */

  const ownStatus = statuses.find(
    (status) => status.own
  );

  const otherStatuses = statuses.filter(
    (status) => !status.own
  );

  const notSeen = otherStatuses.filter(
    (status) => !status.seen
  );

  const seen = otherStatuses.filter(
    (status) => status.seen
  );

  /*
   * =========================================================
   * FILE UPLOAD
   * =========================================================
   */

  const handleFileChange = (event) => {
    const files = event.target.files;

    if (!files || files.length === 0) {
      return;
    }

    if (onUploadStatus) {
      onUploadStatus(files);
    }

    event.target.value = "";
  };

  /*
   * =========================================================
   * OPEN OWN STATUS
   * =========================================================
   */

  const handleOwnStatusClick = () => {
    if (!ownStatus) {
      return;
    }

    if (
      ownStatus.images &&
      ownStatus.images.length > 0
    ) {
      if (onEditStatus) {
        onEditStatus(ownStatus);
      }

      return;
    }

    const uploadInput =
      document.getElementById(
        "status-upload"
      );

    uploadInput?.click();
  };

  return (
    <aside
      className="
        flex
        h-full
        min-h-0
        w-full
        flex-shrink-0
        flex-col
        overflow-hidden

        border-r
        border-[#e5e9ef]
        dark:border-[#2d3745]

        bg-[#f7f9fd]
        dark:bg-[#18202d]

        transition-colors
        duration-300

        md:w-[300px]
        lg:w-[320px]
        xl:w-[340px]
        2xl:w-[360px]
      "
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header
        className="
          flex
          h-[76px]
          flex-shrink-0
          items-center
          justify-between

          border-b
          border-[#e5e9ef]
          dark:border-[#2d3745]

          px-4

          min-[375px]:px-5

          sm:h-[82px]
          sm:px-6

          transition-colors
          duration-300
        "
      >
        <div
          className="
            flex
            min-w-0
            items-center
            gap-2

            sm:gap-3
          "
        >
          {/* BACK */}

          <button
            type="button"
            onClick={() =>
              window.history.back()
            }
            aria-label="Back"
            className="
              flex
              h-9
              w-9
              flex-shrink-0
              items-center
              justify-center
              rounded-full

              text-[#555b63]
              dark:text-[#b9c3cf]

              transition

              hover:bg-[#e9eef7]
              dark:hover:bg-white/10

              hover:text-[#5792f5]

              active:scale-95
            "
          >
            <ArrowLeft
              size={22}
              strokeWidth={1.9}
            />
          </button>

          <h1
            className="
              truncate
              text-[24px]
              font-extrabold
              tracking-[-0.5px]

              text-[#111111]
              dark:text-white

              transition-colors
              duration-300

              min-[375px]:text-[26px]
              sm:text-[28px]
            "
          >
            Updates
          </h1>
        </div>

        {/* =================================================
            ADD MY STATUS
        ================================================= */}

        <label
          htmlFor="status-upload"
          title="Add my status"
          className="
            flex
            h-9
            w-9
            flex-shrink-0
            cursor-pointer
            items-center
            justify-center
            rounded-full

            text-[#666d76]
            dark:text-[#b9c3cf]

            transition

            hover:bg-white
            dark:hover:bg-white/10

            hover:text-[#5792f5]

            active:scale-95
          "
        >
          <Plus
            size={25}
            strokeWidth={1.8}
          />

          <input
            id="status-upload"
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </header>

      {/* =====================================================
          SCROLLABLE STATUS LIST
      ===================================================== */}

      <div
        className="
          min-h-0
          flex-1
          overflow-y-auto
          overflow-x-hidden

          px-4
          pb-6

          min-[375px]:px-5

          sm:px-6

          chat-list-scrollbar
        "
      >
        {/* ===================================================
            MY STATUS
        =================================================== */}

        {ownStatus && (
          <section>
            <h2
              className="
                mb-3
                text-[13px]
                font-semibold

                text-[#70757d]
                dark:text-[#9da8b7]

                transition-colors
                duration-300
              "
            >
              My status
            </h2>

            <button
              type="button"
              onClick={handleOwnStatusClick}
              className="
                flex
                w-full
                items-center
                gap-3
                rounded-2xl

                bg-[#5792f5]

                px-3
                py-3

                text-left

                transition

                hover:bg-[#4d87e7]
                active:scale-[0.99]
              "
            >
              {/* AVATAR */}

              <StatusRing
                seen={Boolean(
                  ownStatus.images?.length
                )}
              >
                <img
                  src={ownStatus.avatar}
                  alt={ownStatus.name}
                  className="
                    h-12
                    w-12
                    rounded-full
                    object-cover
                  "
                />
              </StatusRing>

              {/* DETAILS */}

              <div className="min-w-0 flex-1">
                <p
                  className="
                    truncate
                    text-[14px]
                    font-bold
                    text-white
                  "
                >
                  {ownStatus.name}
                </p>

                <span
                  className="
                    mt-1
                    flex
                    items-center
                    gap-1
                    text-[12px]
                    font-medium
                    text-white
                  "
                >
                  <Edit3 size={12} />

                  {ownStatus.images?.length
                    ? "View status"
                    : "Edit"}
                </span>
              </div>

              {/* SMALL PREVIEW */}

              {ownStatus.images?.length > 0 && (
                <img
                  src={ownStatus.images[0]}
                  alt="My status preview"
                  className="
                    h-11
                    w-11
                    flex-shrink-0
                    rounded-lg
                    object-cover
                  "
                />
              )}
            </button>
          </section>
        )}

        {/* ===================================================
            NOT SEEN
        =================================================== */}

        {notSeen.length > 0 && (
          <section className="mt-7">
            <h2
              className="
                mb-4
                text-[13px]
                font-semibold

                text-[#70757d]
                dark:text-[#9da8b7]

                transition-colors
                duration-300
              "
            >
              Not seen
            </h2>

            <div className="space-y-3">
              {notSeen.map((status) => (
                <StatusItem
                  key={status.id}
                  status={status}
                  onOpen={() =>
                    onOpenStatus?.(status)
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* ===================================================
            SEEN
        =================================================== */}

        {seen.length > 0 && (
          <section
            className={`
              ${
                notSeen.length > 0
                  ? "mt-7"
                  : "mt-5"
              }
            `}
          >
            <h2
              className="
                mb-4
                text-[13px]
                font-semibold

                text-[#70757d]
                dark:text-[#9da8b7]

                transition-colors
                duration-300
              "
            >
              Seen
            </h2>

            <div className="space-y-3">
              {seen.map((status) => (
                <StatusItem
                  key={status.id}
                  status={status}
                  onOpen={() =>
                    onOpenStatus?.(status)
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* ===================================================
            EMPTY
        =================================================== */}

        {!ownStatus &&
          !notSeen.length &&
          !seen.length && (
            <div
              className="
                flex
                min-h-[220px]
                items-center
                justify-center
                px-4
                text-center
              "
            >
              <p
                className="
                  text-sm
                  font-medium

                  text-[#858991]
                  dark:text-[#8d98a8]
                "
              >
                No updates available.
              </p>
            </div>
          )}
      </div>
    </aside>
  );
}

/*
 * ============================================================
 * OTHER PERSON STATUS ITEM
 * ============================================================
 */

function StatusItem({
  status,
  onOpen,
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="
        group
        flex
        w-full
        items-center
        gap-3

        rounded-2xl

        bg-white
        dark:bg-[#202b39]

        px-3
        py-3

        text-left

        transition-colors
        duration-200

        hover:bg-[#eef4fd]
        dark:hover:bg-[#263344]

        active:scale-[0.99]
      "
    >
      {/* =====================================================
          AVATAR
      ===================================================== */}

      <StatusRing seen={status.seen}>
        <img
          src={status.avatar}
          alt={status.name}
          className="
            h-12
            w-12
            rounded-full
            object-cover
          "
        />
      </StatusRing>

      {/* =====================================================
          DETAILS
      ===================================================== */}

      <div className="min-w-0 flex-1">
        <div
          className="
            flex
            min-w-0
            items-center
            justify-between
            gap-2
          "
        >
          <p
            className="
              min-w-0
              truncate
              text-[14px]
              font-bold

              text-[#15171a]
              dark:text-[#e2e7ee]
            "
          >
            {status.name}
          </p>

          <span
            className="
              flex-shrink-0
              text-[11px]
              font-medium

              text-[#70757d]
              dark:text-[#8d98a8]
            "
          >
            {status.time}
          </span>
        </div>

        <p
          className="
            mt-1
            text-[11px]
            font-medium

            text-[#858b94]
            dark:text-[#8995a5]
          "
        >
          {status.seen
            ? "Viewed"
            : "Tap to view"}
        </p>
      </div>
    </button>
  );
}

export default UpdatesList;