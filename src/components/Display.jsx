function Display({ display, preview }) {
  const formatNumber = (val) => {
    if (!val) return '';


    const visualVal = val
      .replace(/Math\.sqrt\(/g, '√')
      .replace(/\)/g, '');

    const parts = visualVal.split(/[+\-×÷^]/);
    const last = parts.pop();

    const formattedLast = /^\d+(\.\d+)?$/.test(last)
      ? Number(last).toLocaleString('id-ID', { maximumFractionDigits: 20 })
      : last;

    const base = visualVal.slice(0, visualVal.length - last.length);
    return base + (val.endsWith('.') ? formattedLast + '.' : formattedLast);
  };

  return (
    <div className="kalkulator-layar p-2">
      <div className="preview-hasil">{preview}</div>
      <div className="display-isi">{formatNumber(display)}</div>
    </div>
  );
}

export default Display;
