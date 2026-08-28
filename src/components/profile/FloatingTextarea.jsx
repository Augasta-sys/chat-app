function FloatingTextarea({
  label,
  value,
  onChange,
}) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={onChange}
        rows={3}
        className="
          peer
          min-h-[104px]
          w-full
          resize-none
          rounded-[8px]
          border
          border-[#d4dae5]
          dark:border-[#3a4656]
          bg-transparent
          px-[14px]
          py-[38px]
          text-[16px]
          font-medium
          leading-[24px]
          text-[#303846]
          dark:text-[#e5eaf1]
          outline-none
          transition-all
          duration-200

          placeholder:text-[#8b929d]
          dark:placeholder:text-[#8995a5]

          focus:border-[2px]
          focus:border-[#5792f5]
        "
      />

      <label
        className="
          absolute
          left-[12px]
          top-0
          -translate-y-1/2
          bg-[#f7f9fd]
          dark:bg-[#11161d]
          px-[4px]
          text-[12px]
          font-medium
          text-[#a0a7b3]
          dark:text-[#8995a5]
          transition-colors
          duration-200

          peer-focus:text-[#5792f5]
        "
      >
        {label}
      </label>
    </div>
  );
}

export default FloatingTextarea;