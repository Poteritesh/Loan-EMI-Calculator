import { formatINR } from '../utils/calculateEMI';

export default function ResultsCard({ result }) {
  const hasResult = Boolean(result);

  const principalShare =
    hasResult && result.totalPayment > 0
      ? Math.round((result.principal / result.totalPayment) * 100)
      : 100;
  const interestShare = hasResult ? 100 - principalShare : 0;

  return (
    <section className="summary-card" aria-label="EMI Calculation Summary">
      <div className="emi-highlight" aria-live="polite">
        <span className="emi-caption">Monthly EMI</span>
        <strong className="emi-amount">
          {hasResult ? formatINR(result.monthlyEmi) : '—'}
        </strong>
        <span className="emi-subtext">
          {hasResult
            ? `For ${result.months} ${result.months === 1 ? 'month' : 'months'}`
            : 'Enter valid loan details to calculate'}
        </span>
      </div>

      <dl className="breakdown-list">
        <div className="breakdown-item">
          <dt>Principal Amount</dt>
          <dd>{hasResult ? formatINR(result.principal) : '—'}</dd>
        </div>
        <div className="breakdown-item">
          <dt>Total Interest</dt>
          <dd className="text-interest">
            {hasResult ? formatINR(result.totalInterest) : '—'}
          </dd>
        </div>
        <div className="breakdown-item breakdown-total">
          <dt>Total Repayment</dt>
          <dd>{hasResult ? formatINR(result.totalPayment) : '—'}</dd>
        </div>
      </dl>

      {hasResult && (
        <div className="ratio-section" aria-label="Principal and Interest Ratio">
          <div
            className="ratio-bar"
            role="img"
            aria-label={`Principal ${principalShare}%, Interest ${interestShare}%`}
          >
            <div
              className="ratio-principal"
              style={{ width: `${principalShare}%` }}
            />
            <div
              className="ratio-interest"
              style={{ width: `${interestShare}%` }}
            />
          </div>
          <div className="ratio-legend">
            <span className="legend-item">
              <span className="legend-dot dot-principal" aria-hidden="true" />
              Principal ({principalShare}%)
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-interest" aria-hidden="true" />
              Interest ({interestShare}%)
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
