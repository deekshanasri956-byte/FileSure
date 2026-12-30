
import AnomalyPanel from './components/AnomalyPanel'
import FinancialCharts from './components/FinancialCharts'
import CompanyTimeline from './components/CompanyTimeline'
import FilingTable from './components/FilingTable'
import './App.css'

import companyData from './data/filings.json'
import { normalizeFilings } from './utils/normalizeFilings'

function App() {
  const rawFilings = companyData.filings

  // Clean and normalize financial records
  const effectiveFilings = normalizeFilings(companyData)

  const latestYear = effectiveFilings[effectiveFilings.length - 1]
  const firstYear = effectiveFilings[0]

  const latestRevenue = latestYear?.revenueCrores
  const latestProfit = latestYear?.profitCrores

  const revenueGrowth =
    firstYear && latestYear && firstYear.revenueCrores !== 0
      ? ((latestRevenue - firstYear.revenueCrores) /
          firstYear.revenueCrores) * 100
      : 0

  const businessInsight =
    `Reported revenue changed by ${revenueGrowth.toFixed(1)}% between the first and latest recorded financial years. However, the sharp movements in FY 2023-24 and FY 2024-25 should be reviewed against the original filings before drawing business conclusions.`

  // Download original filing records
  const downloadJSON = () => {
    const data = JSON.stringify(companyData, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'tarangini-company-filings.json'
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FileSure</span>
        </div>

        <nav>
          <a href="#overview">Overview</a>
          <a href="#financials">Financials</a>
          <a href="#timeline">Company Story</a>
          <a href="#filings">Filings</a>
        </nav>

        <button className="download-btn" onClick={downloadJSON}>
          Download Filings ↓
        </button>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <p className="eyebrow">COMPANY INTELLIGENCE</p>

          <h1>Understand the story behind the numbers.</h1>

          <p>
            Explore Tarangini Packaging's financial performance,
            company milestones and filing history through
            one clear company story.
          </p>
        </section>

        <section className="company-card" id="overview">
          <div>
            <p className="eyebrow">COMPANY OVERVIEW</p>
            <h2>{companyData.company}</h2>
            <p>Company records and financial filing history</p>
          </div>

          <span className="status">Fictional Company</span>
        </section>

        <div className="data-notice">
          <span>ⓘ</span>
          <p>
            The supplied dataset explicitly states that the company
            and all financial figures are fictional. This dashboard
            presents the provided records for analysis.
          </p>
        </div>

        <section className="stats">
          <div className="stat-card">
            <p>Latest Revenue</p>
            <h2>
              {latestRevenue !== undefined
                ? `₹ ${latestRevenue.toFixed(3)} Cr`
                : 'Unavailable'}
            </h2>
            <span>FY {latestYear?.financial_year}</span>
          </div>

          <div className="stat-card">
            <p>Latest Net Profit</p>
            <h2>
              {latestProfit !== undefined
                ? `₹ ${latestProfit.toFixed(3)} Cr`
                : 'Unavailable'}
            </h2>
            <span>FY {latestYear?.financial_year}</span>
          </div>

          <div className="stat-card">
            <p>Financial Years</p>
            <h2>{effectiveFilings.length}</h2>
            <span>Unique account years</span>
          </div>

          <div className="stat-card">
            <p>Data Observations</p>
            <h2>5</h2>
            <span>Issues identified</span>
          </div>
        </section>

        <section className="content-section" id="financials">
          <h2>Business Performance Insight</h2>
          <p>{businessInsight}</p>

          <FinancialCharts filings={effectiveFilings} />
        </section>

        <section className="content-section" id="timeline">
          <CompanyTimeline filings={effectiveFilings} />
        </section>

        <section className="content-section" id="filings">
          <AnomalyPanel rawFilings={rawFilings} />
          <FilingTable filings={rawFilings} />
        </section>
      </main>
    </div>
  )
}

export default App
