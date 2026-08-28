function WallpaperPreview({ color }) {
  return (
    <section
      className="
        flex
        h-full
        min-h-0
        min-w-0
        flex-1
        flex-col
        overflow-hidden

        bg-white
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
          h-[90px]
          shrink-0
          items-center
          justify-center

          border-b
          border-[#e5e8ed]
          dark:border-[#303b4a]

          bg-white
          dark:bg-[#18202d]

          px-4

          transition-colors
          duration-300

          sm:h-[90px]
        "
      >
        <h2
          className="
            text-[15px]
            font-bold

            text-[#111111]
            dark:text-white

            transition-colors
            duration-300

            sm:text-[16px]
          "
        >
          Wallpaper Preview
        </h2>
      </header>

      {/* =================================================
          WALLPAPER
      ================================================== */}

      <div
        className="
          min-h-0
          flex-1
          transition-colors
          duration-300
        "
        style={{
          backgroundColor: color,
        }}
      />
    </section>
  );
}

export default WallpaperPreview;