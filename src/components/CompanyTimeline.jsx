
import companyData from '../data/companyFilings.json'
import { getEffectiveFilings } from '../utils/financialCalculations'

function CompanyTimeline() {
  const filings = getEffectiveFilings(companyData.filings)

  return (
    <div className="timeline">
      <h2>Company Story</h2>

      <p className="timeline-description">
        A year-by-year view of the company's financial journey,
        including revenue growth and profitability.
      </p>

      {filings.map((filing, index) => {
        const previous = filings[index - 1]

        const revenueGrowth = previous
          ? ((filing.revenue - previous.revenue) / previous.revenue) * 100
          : null

        const profitMargin =
          filing.netProfit !== null && filing.revenue > 0
            ? (filing.netProfit / filing.revenue) * 100
            : null

        let story = ''

        if (index === 0) {
          story =
            'The company started its financial journey and recorded its first revenue.'
        } else if (revenueGrowth > 0) {
          story = `Revenue increased by ${revenueGrowth.toFixed(1)}% compared with the previous year.`
        } else if (revenueGrowth < 0) {
          story = `Revenue declined by ${Math.abs(revenueGrowth).toFixed(1)}% compared with the previous year. This deserves attention.`
        } else {
          story = 'Revenue remained unchanged compared with the previous year.'
        }

        return (
          <div className="timeline-item" key={filing.filingId}>
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-year">
                FY {filing.financialYear}
              </span>

              <h3>
                Revenue: ₹ {filing.revenue.toFixed(2)} Cr
              </h3>

              <p>
                {filing.netProfit === null
                  ? 'Net profit information is unavailable.'
                  : `Net profit: ₹ ${filing.netProfit.toFixed(2)} Cr`}
              </p>

              {profitMargin !== null && (
                <p>
                  Profit margin: {profitMargin.toFixed(1)}%
                </p>
              )}

              {previous && (
                <p>
                  Revenue growth: {revenueGrowth.toFixed(1)}%
                </p>
              )}

              <p className="timeline-story">{story}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default CompanyTimeline
