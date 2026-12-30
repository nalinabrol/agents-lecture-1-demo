// Tool: emi_calculator — calculates monthly EMI, total payment, and total interest for a loan.

// Half 1: the menu card the model reads.
export const definition = {
  type: "function",
  function: {
    name: "emi_calculator",
    description:
      "Calculate the exact monthly EMI, total payment, and total interest for a loan given principal, annual interest rate (in percent), and tenure in months. Always use this tool for loan EMI questions instead of estimating by hand.",
    parameters: {
      type: "object",
      properties: {
        principal: {
          type: "number",
          description: "Loan principal amount as a plain number (e.g. 100000 for 1 lakh)",
        },
        annualRate: {
          type: "number",
          description: "Annual interest rate as a percentage (e.g. 12 for 12% per year; 0 for interest-free)",
        },
        months: {
          type: "integer",
          description: "Loan tenure in whole months (e.g. 12 for 1 year)",
        },
      },
      required: ["principal", "annualRate", "months"],
    },
  },
};

function round2(value) {
  return Math.round(value * 100) / 100;
}

// Half 2: the code our program runs. Always returns a string and never crashes on bad input.
export function run(input) {
  if (!input || typeof input !== "object") {
    return "Error: input must provide principal, annualRate, and months.";
  }

  const principal = input.principal;
  const annualRate = input.annualRate;
  const months = input.months;

  if (typeof principal !== "number" || !Number.isFinite(principal) || principal <= 0) {
    return "Error: principal must be a positive number.";
  }
  if (typeof annualRate !== "number" || !Number.isFinite(annualRate) || annualRate < 0) {
    return "Error: annualRate must be a non-negative number.";
  }
  if (!Number.isInteger(months) || months <= 0) {
    return "Error: months must be a positive whole number.";
  }

  let monthlyEmi;
  if (annualRate === 0) {
    monthlyEmi = principal / months;
  } else {
    const monthlyRate = annualRate / 12 / 100;
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  if (!Number.isFinite(monthlyEmi)) {
    return "Error: loan values are too large to calculate.";
  }

  const totalPayment = monthlyEmi * months;
  const totalInterest = totalPayment - principal;

  return JSON.stringify({
    monthlyEmi: round2(monthlyEmi),
    totalPayment: round2(totalPayment),
    totalInterest: round2(totalInterest),
  });
}
