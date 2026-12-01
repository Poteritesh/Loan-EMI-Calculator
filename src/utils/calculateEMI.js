export const INPUT_LIMITS = {
  principal: { min: 0, max: 1_000_000_000 }, // ₹100 Crore
  annualRate: { min: 0, max: 50 }, // 50% p.a.
  tenureYears: { min: 0, max: 50 }, // 50 years
};

/**
 * Parses a numeric input value safely.
 * Returns null for empty, non-numeric, NaN, or infinite values.
 */
export function parseNumericInput(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  if (trimmed === '') {
    return null;
  }

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Validates loan inputs and returns normalized numeric values and field errors.
 */
export function validateLoanInputs({ principal, annualRate, tenureYears }) {
  const errors = {};

  const parsedPrincipal = parseNumericInput(principal);
  if (parsedPrincipal === null) {
    errors.principal = 'Please enter a valid loan amount.';
  } else if (parsedPrincipal <= INPUT_LIMITS.principal.min) {
    errors.principal = 'Loan amount must be greater than zero.';
  } else if (parsedPrincipal > INPUT_LIMITS.principal.max) {
    errors.principal = 'Loan amount cannot exceed ₹1,00,00,00,000 (100 Cr).';
  }

  const parsedRate = parseNumericInput(annualRate);
  if (parsedRate === null) {
    errors.annualRate = 'Please enter a valid interest rate.';
  } else if (parsedRate < INPUT_LIMITS.annualRate.min) {
    errors.annualRate = 'Interest rate cannot be negative.';
  } else if (parsedRate > INPUT_LIMITS.annualRate.max) {
    errors.annualRate = `Interest rate cannot exceed ${INPUT_LIMITS.annualRate.max}% per annum.`;
  }

  const parsedTenure = parseNumericInput(tenureYears);
  if (parsedTenure === null) {
    errors.tenureYears = 'Please enter a valid loan tenure.';
  } else if (parsedTenure <= INPUT_LIMITS.tenureYears.min) {
    errors.tenureYears = 'Loan tenure must be greater than zero.';
  } else if (parsedTenure > INPUT_LIMITS.tenureYears.max) {
    errors.tenureYears = `Loan tenure cannot exceed ${INPUT_LIMITS.tenureYears.max} years.`;
  } else if (parsedTenure * 12 < 1) {
    errors.tenureYears = 'Loan tenure must be at least 1 month.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    values: {
      principal: parsedPrincipal,
      annualRate: parsedRate,
      tenureYears: parsedTenure,
    },
  };
}

/**
 * Calculates Monthly EMI, Total Payment, and Total Interest using the
 * standard reducing-balance EMI formula, with explicit 0% interest handling.
 * Returns null if inputs are invalid or produce non-finite results.
 */
export function calculateEMI(inputs) {
  const { isValid, values } = validateLoanInputs(inputs);
  if (!isValid) {
    return null;
  }

  const { principal, annualRate, tenureYears } = values;
  const months = tenureYears * 12;

  let monthlyEmi;
  let totalPayment;
  let totalInterest;

  if (annualRate === 0) {
    monthlyEmi = principal / months;
    totalPayment = principal;
    totalInterest = 0;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const growthFactor = Math.pow(1 + monthlyRate, months);

    if (!Number.isFinite(growthFactor) || growthFactor <= 1) {
      return null;
    }

    monthlyEmi = (principal * monthlyRate * growthFactor) / (growthFactor - 1);
    totalPayment = monthlyEmi * months;
    totalInterest = Math.max(0, totalPayment - principal);
  }

  if (
    !Number.isFinite(monthlyEmi) ||
    !Number.isFinite(totalPayment) ||
    !Number.isFinite(totalInterest)
  ) {
    return null;
  }

  return {
    monthlyEmi,
    totalPayment,
    totalInterest,
    principal,
    months,
  };
}

/**
 * Formats a numeric amount in INR using Indian numbering separators (en-IN).
 */
export function formatINR(amount, fractionDigits = 0) {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount);
}
