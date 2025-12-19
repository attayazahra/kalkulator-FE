import Button from './Button'

const buttons = [
  '⌫', 'AC', '%', '√',
  '7', '8', '9', '÷',
  '4', '5', '6', '×',
  '1', '2', '3', '-',
  '0', '.', '^', '+',
  '🕘','='
]

function ButtonGrid({ handleClick }) {
  return (
    <div
      className="d-grid gap-2"
      style={{ gridTemplateColumns: 'repeat(4, 1fr)', display: 'grid' }}
    >
      {buttons.map((btn, idx) => (
        <Button key={idx} value={btn} handleClick={handleClick} />
      ))}
    </div>
  )
}

export default ButtonGrid
