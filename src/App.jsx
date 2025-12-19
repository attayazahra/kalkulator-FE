import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import Display from './components/Display';
import ButtonGrid from './components/ButtonGrid';

function App() {
  const [display, setDisplay] = useState('');
  const [expression, setExpression] = useState('');
  const [preview, setPreview] = useState('');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const formatDate = () => {
    const now = new Date();
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(now);
  };

  const cleanLeadingZero = (input) => {
    return input.replace(/\b0+(\d+)(?!\.)/g, '$1');
  };

  const updatePreview = (expr) => {
    try {
      if (/[+\-×÷^%]$/.test(expr)) {
        setPreview('');
        return;
      }

      const converted = cleanLeadingZero(expr)
        .replace(/(\d+(\.\d+)?)%/g, '($1/100)')
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/(\d+(\.\d+)?)\^(\d+(\.\d+)?)/g, 'Math.pow($1,$3)');

      const result = eval(converted);

      if (!isNaN(result) && isFinite(result)) {
        setPreview(result.toString());
      } else {
        setPreview('');
      }
    } catch (error) {
      setPreview('');
    }
  };

  const handleClick = (value) => {
    const isDisplayEmpty = display === '';
    const lastChar = display.slice(-1);
    const lastCharExpr = expression.slice(-1);
    const operators = ['+', '-', '×', '÷', '^'];
    const isOperator = operators.includes(value);
    const isLastCharOperator = operators.includes(lastChar);

    if (value === 'AC') {
      setDisplay('');
      setExpression('');
      setPreview('');
      return;
    }

    if (value === '⌫') {
      setDisplay(display.slice(0, -1));
      setExpression(expression.slice(0, -1));
      updatePreview(expression.slice(0, -1));
      return;
    }

    if (value === '🕘') {
      setShowHistory(showHistory == false ? true : false);
      return;
    }

    if (value === '=' && isDisplayEmpty) {
      return;
    }

    if (value === '.') {
      if (isDisplayEmpty) {
        setDisplay('0.');
        setExpression('0.');
        updatePreview('0.');
        return;
      }
      const lastNumberMatch = display.match(/(\d+(\.\d+)?)$/);
      if (lastNumberMatch && lastNumberMatch[0].includes('.')) {
        return;
      }
    }

    if (isOperator && isLastCharOperator) {
      if (value === '-' && lastChar !== '-') {
      } else {
        const newDisplay = display.slice(0, -1) + value;
        const newExpr = expression.slice(0, -1) + value;
        setDisplay(newDisplay);
        setExpression(newExpr);
        updatePreview(newExpr);
        return;
      }
    }

    if (isDisplayEmpty && isOperator && value !== '-') {
      return;
    }

    if (value === '%') {
      if (display === '' || /[+\-×÷^]$/.test(display)) return;
      const newDisplay = display + value;
      const newExpr = expression + value;
      setDisplay(newDisplay);
      setExpression(newExpr);
      updatePreview(newExpr);
      return;
    }

    if (value === '√') {
      const newDisplay = display + '√';
      const newExpr = expression + 'Math.sqrt(';
      setDisplay(newDisplay);
      setExpression(newExpr);
      return;
    }

    if (
      value === '0' &&
      (display === '0' || (isLastCharOperator && display.endsWith('0') && !display.endsWith('.0')))
    ) {
      return;
    }

    if (value === '=') {
      try {
        const converted = cleanLeadingZero(expression)
          .replace(/(\d+(\.\d+)?)%/g, '($1/100)')
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/(\d+(\.\d+)?)\^(\d+(\.\d+)?)/g, 'Math.pow($1,$3)');

        const result = eval(converted);

        if (!isNaN(result) && isFinite(result)) {
          setHistory([
            ...history,
            {
              expression: display,
              result: result.toString(),
              date: formatDate()
            }
          ]);
          setDisplay(result.toString());
          setExpression(result.toString());
          setPreview('');
        } else {
          setDisplay('Error');
          setExpression('');
          setPreview('');
        }
      } catch (error) {
        setDisplay('Error');
        setExpression('');
        setPreview('');
      }
      return;
    }

    const newDisplay = display + value;
    const newExpr = lastCharExpr === '(' ? expression + value + ')' : expression + value;

    setDisplay(newDisplay);
    setExpression(newExpr);
    updatePreview(newExpr);
  };

  const handleUseHistory = (exp, res) => {
    setDisplay(res);
    setExpression(res);
    setPreview('');
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <div className="d-flex flex-wrap justify-content-center gap-4">
        <div className="kalkulator-wrapper">
          <h4 className="text-center mb-3">Kalkulator</h4>
          <Display display={display} preview={preview} />
          <ButtonGrid handleClick={handleClick} />
        </div>

        {showHistory == true && history.length > 0 && (
          <div className="riwayat-wrapper">
            <div className="riwayat-header d-flex justify-content-between align-items-center mb-2">
              <h6 className="mb-0 text-dark">Riwayat</h6>
              <button onClick={clearHistory} className="btn btn-sm btn-danger">
                Hapus Semua
              </button>
            </div>
            <ul className="p-0 m-0 list-riwayat">
              {history
                .slice()
                .reverse()
                .map((item, i) => (
                  <li
                    key={i}
                    className="riwayat-item"
                    onClick={() => handleUseHistory(item.expression, item.result)}
                  >
                    <div className="riwayat-ekspresi">{item.expression}</div>
                    <div className="riwayat-hasil">
                      {Number(item.result).toLocaleString('id-ID')}
                    </div>
                    <div className="riwayat-tanggal">{item.date}</div>
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
