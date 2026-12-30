# FileSure – Company Story Dashboard

🚀 **Live Website:** https://filesure-xi-flax.vercel.app/

💻 **GitHub Repository:** https://github.com/deekshanasri956-byte/FileSure

# FileSure – Company Intelligence Dashboard

### Turning Company Filings into Business Insights

FileSure is a company intelligence dashboard that transforms structured financial filing records into clear business insights. It helps business owners, Chartered Accountants and legal professionals understand a company's financial journey without manually analysing raw filing data.

## Project Status

FileSure is a working frontend prototype built with React and Vite.
It uses synthetic company filing data to demonstrate financial
analysis, data quality checks and business storytelling.

## Project Overview

FileSure uses company filing data to explain what happened to a business over the years. It presents financial performance, highlights unusual data patterns and provides a simple year-by-year company story.

## Key Features

- **Company Overview:** Displays company information and key financial metrics.
- **Financial Analysis:** Visualises yearly revenue and net profit.
- **Company Story:** Explains year-by-year financial changes.
- **Business Insights:** Calculates revenue growth and profit margin.
- **Data Quality Checks:** Identifies duplicate financial-year filings, missing values and revenue declines.
The dashboard preserves original filing records and applies
a priority-based approach to identify the effective filing
when multiple records exist for the same financial year.
Missing values are displayed as unavailable rather than
being treated as zero.
- **Filing Records:** Displays the original filing data in a structured table.
- **JSON Download:** Allows users to download the original filing records.
- **Responsive Design:** Supports desktop and mobile screens.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| Recharts | Financial visualisations |
| CSS | Styling and responsive design |
| JSON | Company filing data |

## Demo Company

**Aarohan Technologies Private Limited**

- Industry: Information Technology
- Location: Chennai, India
- Incorporation Year: 2021

**Data Disclaimer:** Aarohan Technologies is a fictional demo company. All financial figures and filing records are synthetic and are not actual MCA records.

## Data Processing Flow

1. Load structured company filing records from JSON.
2. Identify effective filings for each financial year.
3. Calculate financial summaries and growth metrics.
4. Detect missing values, duplicate filings and revenue changes.
5. Display the results through charts, a company timeline and data quality observations.
6. Allow users to download the original JSON records.

## Run Locally

Clone the repository:

```bash
git clone https://github.com/deekshanasri956-byte/FileSure
```

Navigate into the project:

```bash
cd FileSure
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Project Objective

The goal of FileSure is to make company filing information easier to understand by turning raw financial records into meaningful, transparent and accessible business insights.
