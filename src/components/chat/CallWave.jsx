function CallWave() {
  return (
    <div
      className="
        absolute
        left-1/2
        top-1/2
        z-10
        w-[110px]
        -translate-x-1/2
        -translate-y-1/2
        sm:w-[130px]
        md:w-[145px]
      "
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 180 40"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="
            M0 20
            C10 5 20 5 30 20
            S50 35 60 20
            S80 5 90 20
            S110 35 120 20
            S140 5 150 20
            S170 35 180 20
          "
          stroke="#5792F5"
          strokeWidth="1.5"
        />

        <path
          d="
            M0 20
            C10 35 20 35 30 20
            S50 5 60 20
            S80 35 90 20
            S110 5 120 20
            S140 35 150 20
            S170 5 180 20
          "
          stroke="#5792F5"
          strokeWidth="1.2"
        />

        <path
          d="
            M0 20
            C10 12 20 12 30 20
            S50 28 60 20
            S80 12 90 20
            S110 28 120 20
            S140 12 150 20
            S170 28 180 20
          "
          stroke="#5792F5"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

export default CallWave;