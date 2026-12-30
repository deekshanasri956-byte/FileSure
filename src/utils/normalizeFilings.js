
// Convert all financial values into ₹ crore
function convertToCrores(value, unit) {
  if (value === null || value === undefined) return null;

  switch (unit?.toLowerCase()) {
    case "rupees":
      return value / 10000000;
    case "lakhs":
      return value / 100;
    case "crores":
      return value;
    default:
      return null;
  }
}

// Convert different date formats into YYYY-MM-DD
function normalizeDate(date) {
  if (!date) return null;

  if (date.includes("/")) {
    const [day, month, year] = date.split("/");
    return `${year}-${month}-${day}`;
  }

  return date;
}

export function normalizeFilings(data) {
  // Keep only financial account filings
  const accounts = data.filings.filter(
    (filing) => filing.form === "Accounts"
  );

  // Normalize dates and financial units
  const normalized = accounts.map((filing) => ({
    ...filing,
    filed: normalizeDate(filing.filed),
    revenueCrores: convertToCrores(filing.revenue, filing.unit),
    profitCrores: convertToCrores(filing.profit, filing.unit),
  }));

  // Remove exact duplicate filings after date normalization
  const uniqueFilings = normalized.filter(
    (filing, index, self) =>
      index === self.findIndex(
        (item) =>
          item.id === filing.id &&
          item.filed === filing.filed &&
          item.financial_year === filing.financial_year
      )
  );

  // Select the revised filing when multiple accounts exist for a year
  const yearlyFilings = {};

  uniqueFilings.forEach((filing) => {
    const year = filing.financial_year;

    if (
      !yearlyFilings[year] ||
      filing.note?.toLowerCase() === "revised"
    ) {
      yearlyFilings[year] = filing;
    }
  });

  return Object.values(yearlyFilings).sort((a, b) =>
    a.financial_year.localeCompare(b.financial_year)
  );
}
