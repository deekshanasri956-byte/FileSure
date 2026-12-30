
// Select the most appropriate filing for each financial year.
export function getEffectiveFilings(filings) {
  const priority = {
    Amended: 4,
    Verified: 3,
    Original: 2,
    Incomplete: 1
  }

  const grouped = {}

  filings.forEach((filing) => {
    const year = filing.financialYear

    if (!grouped[year]) {
      grouped[year] = filing
    } else {
      const current = grouped[year]

      if (priority[filing.filingStatus] > priority[current.filingStatus]) {
        grouped[year] = filing
      }
    }
  })

  return Object.values(grouped).sort((a, b) =>
    a.financialYear.localeCompare(b.financialYear)
  )
}

// Calculate the latest revenue and profit.
export function getFinancialSummary(filings) {
  const effectiveFilings = getEffectiveFilings(filings)

  const latest = effectiveFilings[effectiveFilings.length - 1]

  return {
    latestRevenue: latest?.revenue ?? null,
    latestProfit: latest?.netProfit ?? null,
    totalYears: effectiveFilings.length
  }
}

// Calculate revenue growth between two years.
export function calculateRevenueGrowth(current, previous) {
  if (previous === null || previous === undefined || previous === 0) {
    return null
  }

  return ((current - previous) / previous) * 100
}
