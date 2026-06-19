function NumberCell({
  number,
  label,
  isSelected,
  isReserved,
  isDisabled,
  rowColorClass,
  onToggle,
}) {
  const isMarked = isSelected || isReserved

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={
        isReserved
          ? `Number ${label} is already selected by another client`
          : `${isSelected ? 'Unselect' : 'Select'} number ${label}`
      }
      disabled={isDisabled}
      onClick={() => onToggle(number)}
      className={[
        'relative aspect-square rounded-lg text-center tracking-normal text-slate-950 shadow-sm ring-1 ring-white/80 transition duration-200',
        'flex items-center justify-center',
        'hover:-translate-y-0.5 hover:shadow-md',
        'focus:outline-none focus:ring-4 focus:ring-cyan-300',
        'disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:shadow-sm',
        isMarked
          ? 'bg-emerald-200 text-emerald-950 ring-2 ring-emerald-500'
          : rowColorClass,
      ].join(' ')}
    >
      <span
        className={[
          'text-[clamp(18px,3.2vw,36px)] font-medium leading-none',
          isMarked ? 'opacity-55' : '',
        ].join(' ')}
      >
        {label}
      </span>
      {isMarked && (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-3xl font-black leading-none text-rose-600 sm:text-4xl lg:text-6xl"
        >
          ×
        </span>
      )}
    </button>
  )
}

export default NumberCell
