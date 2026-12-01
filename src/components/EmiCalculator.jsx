import { useMemo, useState } from 'react';
import CalculatorForm from './CalculatorForm';
import ResultsCard from './ResultsCard';
import { calculateEMI, validateLoanInputs } from '../utils/calculateEMI';

const DEFAULT_INPUTS = {
  principal: '500000',
  annualRate: '8.5',
  tenureYears: '5',
};

export default function EmiCalculator() {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validation = useMemo(() => validateLoanInputs(inputs), [inputs]);
  const result = useMemo(
    () => (validation.isValid ? calculateEMI(inputs) : null),
    [inputs, validation.isValid]
  );

  const handleFieldChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleFieldBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTouched({
      principal: true,
      annualRate: true,
      tenureYears: true,
    });
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setTouched({});
    setSubmitted(false);
  };

  const visibleErrors = {
    principal:
      submitted || touched.principal ? validation.errors.principal : undefined,
    annualRate:
      submitted || touched.annualRate
        ? validation.errors.annualRate
        : undefined,
    tenureYears:
      submitted || touched.tenureYears
        ? validation.errors.tenureYears
        : undefined,
  };

  return (
    <main className="page-shell">
      <div className="calculator-container">
        <header className="calculator-header">
          <h1>Loan EMI Calculator</h1>
          <p>
            Calculate your monthly installment, total interest, and total
            repayment in INR.
          </p>
        </header>

        <div className="calculator-grid">
          <CalculatorForm
            inputs={inputs}
            errors={visibleErrors}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
          <ResultsCard result={result} />
        </div>
      </div>
    </main>
  );
}
