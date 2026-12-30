
function CompanyTimeline({ filings }) {
  return (
    <div className="timeline">
      <h2>Company Story</h2>

      <p className="timeline-description">
        A year-by-year view of Tarangini Packaging's financial journey.
      </p>

      {filings.map((filing, index) => {
        const previous = filings[index - 1]

        const revenueGrowth =
          previous && previous.revenueCrores !== 0
            ? ((filing.revenueCrores - previous.revenueCrores) /
                previous.revenueCrores) * 100
            : null

        const profitMargin =
          filing.profitCrores !== null && filing.revenueCrores > 0
            ? (filing.profitCrores / filing.revenueCrores) * 100
            : null

        let story = ''

        if (index === 0) {
          story = 'The first recorded financial year in the supplied filings.'
        } else if (revenueGrowth > 0) {
          story = `Revenue increased by ${revenueGrowth.toFixed(1)}% compared with the previous recorded year.`
        } else if (revenueGrowth < 0) {
          story = `Revenue declined by ${Math.abs(revenueGrowth).toFixed(1)}% compared with the previous recorded year.`
        } else {
          story = 'Revenue remained unchanged compared with the previous recorded year.'
        }

        return (
          <div className="timeline-item" key={filing.id}>
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-year">
                FY {filing.financial_year}
              </span>

              <h3>
                Revenue: ₹ {filing.revenueCrores.toFixed(3)} Cr
              </h3>

              <p>
                Net profit: ₹ {filing.profitCrores.toFixed(3)} Cr
              </p>

              {profitMargin !== null && (
                <p>Profit margin: {profitMargin.toFixed(1)}%</p>
              )}

              {revenueGrowth !== null && (
                <p>Revenue growth: {revenueGrowth.toFixed(1)}%</p>
              )}

              <p className="timeline-story">{story}</p>

              {filing.note && (
                <p>Filing note: {filing.note}</p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default CompanyTimeline
