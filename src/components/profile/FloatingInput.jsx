function FloatingInput({
  label,
  value,
  onChange,
  active = false,
  placeholder = "",
}) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`
          peer
          h-[56px]
          w-full
          rounded-[8px]
          border
          bg-transparent
          px-[14px]
          pt-[8px]
          text-[16px]
          font-medium
          outline-none
          transition-all

          text-[#303846]
          dark:text-[#e5eaf1]

          ${
            active
              ? "border-[#5792f5] border-[2px]"
              : "border-[#d4dae5] dark:border-[#3a4656]"
          }

          focus:border-[#5792f5]
          focus:border-[2px]

          placeholder:text-[#8b929d]
          dark:placeholder:text-[#8995a5]
        `}
      />

      <label
        className={`
          absolute
          left-[12px]
          top-0
          -translate-y-1/2
          px-[4px]
          text-[12px]
          font-medium
          transition-colors
          duration-200

          bg-[#f7f9fd]
          dark:bg-[#11161d]

          ${
            active
              ? "text-[#5792f5]"
              : "text-[#a0a7b3] dark:text-[#8995a5]"
          }

          peer-focus:text-[#5792f5]
        `}
      >
        {label}
      </label>
    </div>
  );
}

export default FloatingInput;