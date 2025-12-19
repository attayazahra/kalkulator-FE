function Button({ value, handleClick }) {
  let className = 'btn-angka'

  if (['+', '-', '×', '.', '÷', '=', '^'].includes(value)) {
    className = 'btn-operator'
  } else if (['⌫'].includes(value)) {
    className = 'btn-hapus'
  } else if (['AC', '%', '√'].includes(value)) {
    className = 'btn-fungsi'
  }

  return (
    <button className={`btn ${className}`} onClick={() => handleClick(value)}>
      {value}
    </button>
  )
}

export default Button
