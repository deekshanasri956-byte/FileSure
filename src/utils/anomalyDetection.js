
export function detectAnomalies(filings) {
  const anomalies = []

  // Check for multiple filings in the same financial year.
  const yearGroups = {}

  filings.forEach((filing) => {
    if (!yearGroups[filing.financialYear]) {
      yearGroups[filing.financialYear] = []
    }

    yearGroups[filing.financialYear].push(filing)
  })

  Object.entries(yearGroups).forEach(([year, records]) => {
    if (records.length > 1) {
      anomalies.push({
        id: `duplicate-${year}`,
        type: 'Duplicate Filing',
        severity: 'Medium',
        year,
        message: `${records.length} filings found for ${year}. Their financial values differ.`,
        recommendation: 'Review the original and amended filings before accepting the final figures.'
      })
    }
  })

  // Check for missing financial values.
  filings.forEach((filing) => {
    if (filing.revenue === null || filing.netProfit === null) {
      anomalies.push({
        id: `missing-${filing.filingId}`,
        type: 'Missing Financial Data',
        severity: 'High',
        year: filing.financialYear,
        message: `Financial information is incomplete in ${filing.filingId}.`,
        recommendation: 'Obtain the complete filing before calculating financial performance.'
      })
    }
  })

  // Check for unusual revenue declines.
  const sortedFilings = [...filings].sort((a, b) =>
    a.financialYear.localeCompare(b.financialYear)
  )

  for (let i = 1; i < sortedFilings.length; i++) {
    const previous = sortedFilings[i - 1]
    const current = sortedFilings[i]

    if (
      current.revenue !== null &&
      previous.revenue !== null &&
      previous.revenue > 0
    ) {
      const decline =
        ((previous.revenue - current.revenue) / previous.revenue) * 100

      if (decline > 15) {
        anomalies.push({
          id: `revenue-decline-${current.filingId}`,
          type: 'Revenue Decline',
          severity: 'High',
          year: current.financialYear,
          message: `Revenue declined by ${decline.toFixed(1)}% compared with the previous record.`,
          recommendation: 'Investigate the reason for the revenue decline.'
        })
      }
    }
  }

  return anomalies
}
