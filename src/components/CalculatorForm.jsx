export default function CalculatorForm({
  inputs,
  errors,
  onChange,
  onBlur,
  onSubmit,
  onReset,
}) {
  const fields = [
    {
      id: 'principal',
      label: 'Loan Amount',
      prefix: '₹',
      placeholder: 'e.g. 500000',
      hint: 'Max ₹100 Cr',
    },
    {
      id: 'annualRate',
      label: 'Annual Interest Rate',
      suffix: '% p.a.',
      placeholder: 'e.g. 8.5',
      hint: '0% – 50%',
    },
    {
      id: 'tenureYears',
      label: 'Loan Tenure',
      suffix: 'Years',
      placeholder: 'e.g. 5',
      hint: 'Up to 50 years',
    },
  ];

  return (
    <form
      className="calculator-form"
      onSubmit={onSubmit}
      noValidate
      aria-label="Loan details"
    >
      {fields.map(({ id, label, prefix, suffix, placeholder, hint }) => {
        const error = errors[id];
        const errorId = `${id}-error`;
        const hintId = `${id}-hint`;
        const describedBy = [error ? errorId : null, hint ? hintId : null]
          .filter(Boolean)
          .join(' ');

        return (
          <div className="field-group" key={id}>
            <div className="field-label-row">
              <label htmlFor={id} className="field-label">
                {label}
              </label>
              {hint && (
                <span id={hintId} className="field-hint">
                  {hint}
                </span>
              )}
            </div>

            <div className={`input-wrapper${error ? ' has-error' : ''}`}>
              {prefix && (
                <span className="input-affix input-prefix" aria-hidden="true">
                  {prefix}
                </span>
              )}
              <input
                id={id}
                name={id}
                type="text"
                inputMode="decimal"
                value={inputs[id]}
                onChange={(e) => onChange(id, e.target.value)}
                onBlur={() => onBlur(id)}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={describedBy || undefined}
                className="field-input"
                autoComplete="off"
              />
              {suffix && (
                <span className="input-affix input-suffix" aria-hidden="true">
                  {suffix}
                </span>
              )}
            </div>

            {error && (
              <p id={errorId} className="field-error" role="alert">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Calculate EMI
        </button>
        <button type="button" className="btn-secondary" onClick={onReset}>
          Reset
        </button>
      </div>
    </form>
  );
}
