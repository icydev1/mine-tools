export interface Tool {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  implemented: boolean; // True if a specific calculator UI exists, False if only SEO content
}

export const TOOLS_DATA: Tool[] = [
  // --- FINANCE (High Priority) ---
  { id: 'emi', name: 'EMI Calculator', slug: '/emi-calculator', description: 'Calculate monthly loan payments, total interest, and amortization.', category: 'Finance', priority: 'High', implemented: true },
  { id: 'gst', name: 'GST Calculator (India)', slug: '/gst-calculator-india', description: 'Calculate GST inclusive/exclusive amounts with tax breakdowns.', category: 'Finance', priority: 'High', implemented: true },
  { id: 'sip', name: 'SIP Returns Calculator', slug: '/sip-calculator', description: 'Estimate returns on Systematic Investment Plans with CAGR.', category: 'Finance', priority: 'High', implemented: true },
  { id: 'simple-interest', name: 'Simple Interest Calculator', slug: '/simple-interest-calculator', description: 'Interest for principal, rate, and time.', category: 'Finance', priority: 'Medium', implemented: true },
  { id: 'vat', name: 'VAT Calculator', slug: '/vat-calculator', description: 'Calculate VAT-added/removed using variable rates.', category: 'Finance', priority: 'Medium', implemented: true },
  { id: 'compound-interest', name: 'Compound Interest Calculator', slug: '/compound-interest-calculator', description: 'Future value with multiple compounding frequencies.', category: 'Finance', priority: 'Medium', implemented: true },
  { id: 'loan-eligibility', name: 'Loan Eligibility Calculator', slug: '/loan-eligibility-calculator', description: 'Estimate max loan based on income and expenses.', category: 'Finance', priority: 'Medium', implemented: true },
  { id: 'fd-calc', name: 'FD Calculator', slug: '/fd-recurring-deposit-calculator', description: 'Interest and maturity amount for Fixed Deposits.', category: 'Finance', priority: 'Medium', implemented: true },
  { id: 'salary', name: 'Take-home Salary', slug: '/take-home-salary-calculator', description: 'Gross to net pay estimator.', category: 'Finance', priority: 'High', implemented: true },
  { id: 'tip', name: 'Tip Calculator', slug: '/tip-calculator', description: 'Calculate tip amount and split bill.', category: 'Finance', priority: 'Low', implemented: true },

  // --- MATH ---
  { id: 'percentage', name: 'Percentage Calculator', slug: '/percentage-calculator', description: 'Calculate percentage, change, and reverse percent.', category: 'Math', priority: 'Medium', implemented: true },
  { id: 'discount', name: 'Discount Calculator', slug: '/discount-calculator', description: 'Apply single/multiple discounts, show final price.', category: 'Math', priority: 'Medium', implemented: true },
  { id: 'markup', name: 'Markup & Margin', slug: '/markup-margin-calculator', description: 'Convert between cost, sale price, markup %, and margin %.', category: 'Math', priority: 'Medium', implemented: true },
  { id: 'fraction', name: 'Fraction Calculator', slug: '/fraction-ratio-calculator', description: 'Add/subtract/multiply/divide fractions.', category: 'Math', priority: 'Low', implemented: true },
  { id: 'average', name: 'Average/Mean Calculator', slug: '/average-median-mode-calculator', description: 'Compute descriptive statistics for a list of numbers.', category: 'Math', priority: 'Low', implemented: true },
  { id: 'random-number', name: 'Random Number Generator', slug: '/random-number-generator', description: 'Generate random numbers within a range.', category: 'Math', priority: 'Low', implemented: true },

  // --- HEALTH ---
  { id: 'bmi', name: 'BMI Calculator', slug: '/bmi-calculator', description: 'Body mass index with healthy ranges and advice.', category: 'Health', priority: 'High', implemented: true },
  { id: 'water', name: 'Water Intake Calculator', slug: '/water-intake-calculator', description: 'Recommended daily water intake by weight/activity.', category: 'Health', priority: 'Medium', implemented: true },
  { id: 'calorie', name: 'Calorie / TDEE Calculator', slug: '/calorie-burn-bmr-tdee', description: 'Estimate daily calories based on activity and goals.', category: 'Health', priority: 'Medium', implemented: true },
  { id: 'pregnancy', name: 'Pregnancy Due Date', slug: '/pregnancy-due-date-calculator', description: 'Estimate due date from LMP.', category: 'Health', priority: 'Medium', implemented: true },
  { id: 'ideal-weight', name: 'Ideal Weight Calculator', slug: '/ideal-weight-calculator', description: 'Multiple formulas for ideal body weight.', category: 'Health', priority: 'Medium', implemented: true },

  // --- DATE & TIME ---
  { id: 'age', name: 'Age Calculator', slug: '/age-calculator', description: 'Age in years/months/days and next birthday countdown.', category: 'Date & Time', priority: 'Medium', implemented: true },
  { id: 'date-diff', name: 'Date Difference', slug: '/date-difference-calculator', description: 'Calculate days between two dates.', category: 'Date & Time', priority: 'Medium', implemented: true },
  { id: 'business-days', name: 'Business Days Calculator', slug: '/business-days-calculator', description: 'Count business days excluding weekends.', category: 'Date & Time', priority: 'Medium', implemented: true },
  { id: 'timezone', name: 'Timezone Converter', slug: '/timezone-converter', description: 'Convert times between zones.', category: 'Date & Time', priority: 'Medium', implemented: true },
  { id: 'pomodoro', name: 'Pomodoro Timer', slug: '/pomodoro-timer', description: 'Focus timer for productivity.', category: 'Date & Time', priority: 'Low', implemented: true },
  { id: 'stopwatch', name: 'Stopwatch', slug: '/stopwatch', description: 'Simple stopwatch with laps.', category: 'Date & Time', priority: 'Low', implemented: true },

  // --- BUSINESS ---
  { id: 'invoice', name: 'Invoice Generator', slug: '/invoice-generator', description: 'Create downloadable invoices with tax line items.', category: 'Business', priority: 'High', implemented: true },
  { id: 'roi', name: 'ROI Calculator', slug: '/roi-calculator', description: 'Return on investment over time.', category: 'Business', priority: 'Medium', implemented: true },
  { id: 'margin', name: 'Margin Calculator', slug: '/margin-calculator', description: 'Calculate selling price based on cost and margin.', category: 'Business', priority: 'Medium', implemented: true },
  { id: 'break-even', name: 'Break-even Calculator', slug: '/break-even-calculator', description: 'Units required to cover costs.', category: 'Business', priority: 'Medium', implemented: true },

  // --- CONVERTERS ---
  { id: 'unit-converter', name: 'Universal Unit Converter', slug: '/unit-converter', description: 'Length, mass, volume, area, temperature.', category: 'Converters', priority: 'Medium', implemented: true },
  { id: 'data-unit', name: 'Data Unit Converter', slug: '/data-unit-converter', description: 'Convert bytes ↔ KB/MB/GB/TB.', category: 'Converters', priority: 'Low', implemented: true },
  { id: 'mileage', name: 'Fuel Mileage Converter', slug: '/mileage-converter', description: 'MPG to km/l converter.', category: 'Converters', priority: 'Low', implemented: true },

  // --- SEO & DEV ---
  { id: 'meta-tag', name: 'Meta Tag Generator', slug: '/meta-tag-generator', description: 'Generate SEO-friendly meta tags.', category: 'SEO & Dev', priority: 'Medium', implemented: true },
  { id: 'password', name: 'Password Strength', slug: '/password-strength-checker', description: 'Test and generate strong passwords.', category: 'SEO & Dev', priority: 'Low', implemented: true },
  { id: 'slug', name: 'Slug Generator', slug: '/slug-generator', description: 'Convert titles to clean URL slugs.', category: 'SEO & Dev', priority: 'Low', implemented: true },
  { id: 'qr', name: 'QR Code Generator', slug: '/qr-code-generator', description: 'Create QR codes for URLs.', category: 'SEO & Dev', priority: 'Medium', implemented: true },
  { id: 'word-counter', name: 'Word Counter', slug: '/word-counter', description: 'Count words, characters, and reading time.', category: 'SEO & Dev', priority: 'Medium', implemented: true },
  { id: 'lorem-ipsum', name: 'Lorem Ipsum Generator', slug: '/lorem-ipsum-generator', description: 'Generate placeholder text.', category: 'SEO & Dev', priority: 'Low', implemented: true },
  { id: 'aspect-ratio', name: 'Aspect Ratio Calculator', slug: '/aspect-ratio-calculator', description: 'Calculate dimensions based on ratio.', category: 'SEO & Dev', priority: 'Low', implemented: true },
  { id: 'color-converter', name: 'Color Code Converter', slug: '/color-converter', description: 'Convert HEX, RGB, and HSL color codes.', category: 'SEO & Dev', priority: 'Low', implemented: true },
  { id: 'case-converter', name: 'Case Converter', slug: '/case-converter', description: 'Convert text to Uppercase, Lowercase, Title Case, etc.', category: 'SEO & Dev', priority: 'Low', implemented: true },
  { id: 'json-formatter', name: 'JSON Formatter', slug: '/json-formatter', description: 'Prettify or minify JSON data.', category: 'SEO & Dev', priority: 'Medium', implemented: true },
  { id: 'uuid-generator', name: 'UUID Generator', slug: '/uuid-generator', description: 'Generate random UUIDs (v4).', category: 'SEO & Dev', priority: 'Low', implemented: true }
];

export const CATEGORIES = [...new Set(TOOLS_DATA.map(t => t.category))];