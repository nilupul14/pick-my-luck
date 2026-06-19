import NumberCell from './NumberCell'

const rowColors = [
  'bg-sky-100 hover:bg-sky-200',
  'bg-cyan-100 hover:bg-cyan-200',
  'bg-lime-100 hover:bg-lime-200',
  'bg-amber-100 hover:bg-amber-200',
  'bg-orange-100 hover:bg-orange-200',
  'bg-rose-100 hover:bg-rose-200',
  'bg-purple-100 hover:bg-purple-200',
  'bg-indigo-100 hover:bg-indigo-200',
  'bg-blue-100 hover:bg-blue-200',
  'bg-teal-100 hover:bg-teal-200',
]

function NumberGrid({
  numbers,
  selectedNumbers,
  onToggleNumber,
  formatNumber,
  selectionLimitReached,
  reservedNumbers,
}) {
  return (
    <div
      className="grid grid-cols-10 gap-1 rounded-lg bg-white p-1 shadow-inner ring-1 ring-white sm:gap-1.5 sm:p-1.5"
      aria-label="Lucky number selection grid"
    >
      {numbers.map((number) => {
        const rowIndex = Math.floor(number / 10)

        const isSelected = selectedNumbers.has(number)
        const isReserved = reservedNumbers.has(number)

        return (
          <NumberCell
            key={number}
            number={number}
            label={formatNumber(number)}
            isSelected={isSelected}
            isReserved={isReserved}
            isDisabled={isReserved || (selectionLimitReached && !isSelected)}
            rowColorClass={rowColors[rowIndex]}
            onToggle={onToggleNumber}
          />
        )
      })}
    </div>
  )
}

export default NumberGrid
