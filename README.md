# Loan EMI Calculator

A clean, responsive Loan EMI (Equated Monthly Installment) Calculator built with **React** and **Vite**.

## Features

- **Real-time & On-Submit Calculation**: Updates Monthly EMI, Total Interest, and Total Repayment automatically when valid inputs change or when **Calculate EMI** is clicked.
- **0% Interest Support**: Accurately computes `Principal / Months` when the annual interest rate is `0%`.
- **Indian Currency Formatting**: Displays all monetary values in INR (`₹`) using `en-IN` number separators (e.g., `₹12,50,000`).
- **Accessible & Responsive UI**: Works cleanly across mobile, tablet, and desktop screens with proper `<label>` associations, `aria-invalid`, `aria-describedby`, and `role="alert"` error messages.
- **Strict Input Validation**: Prevents `NaN`, `Infinity`, negative values, or invalid figures from appearing in the UI.

## Technologies Used

- React 19
- Vite 6
- JavaScript (ES6+)
- CSS3 (responsive layout with CSS custom properties)

## Setup Instructions

### Prerequisites
- Node.js 18+ (tested with Node 24)
- npm

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## EMI Calculation Formula

The calculator uses the standard reducing-balance EMI formula:

$$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

Where:
- **$P$**: Loan principal amount (INR)
- **$r$**: Monthly interest rate = $\frac{\text{Annual Interest Rate}}{12 \times 100}$
- **$n$**: Total number of monthly installments = $\text{Loan Tenure (Years)} \times 12$

### Special Case: 0% Interest Rate
When the annual interest rate is `0%`:
- $\text{EMI} = \frac{P}{n}$
- $\text{Total Payment} = P$
- $\text{Total Interest} = 0$

### Totals
- $\text{Total Payment} = \text{EMI} \times n$
- $\text{Total Interest} = \text{Total Payment} - P$

## Validation Rules

| Field | Rules |
| --- | --- |
| **Loan Amount (INR)** | Must be a valid finite number, `> 0`, and `<= ₹1,00,00,00,000` (100 Crore). |
| **Annual Interest Rate (%)** | Must be a valid finite number, `>= 0%`, and `<= 50%`. |
| **Loan Tenure (Years)** | Must be a valid finite number, `> 0`, `<= 50` years, and at least 1 month (`tenure * 12 >= 1`). |

Empty, non-numeric, or out-of-bounds values display clear inline error messages and suppress invalid numeric output.
