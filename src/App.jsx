import AnomalyPanel from './components/AnomalyPanel'
import FinancialCharts from './components/FinancialCharts'
import './App.css'
import companyData from './data/companyFilings.json'
import { getEffectiveFilings, getFinancialSummary } from './utils/financialCalculations'
import { detectAnomalies } from './utils/anomalyDetection'
import CompanyTimeline from './components/CompanyTimeline'
import FilingTable from './components/FilingTable'

function App() {
  const filings = companyData.filings

const effectiveFilings = getEffectiveFilings(filings)

const summary = getFinancialSummary(filings)

const anomalies = detectAnomalies(filings)
const firstYear = effectiveFilings[0]
const latestYear = effectiveFilings[effectiveFilings.length - 1]

const revenueGrowth = firstYear
  ? ((latestYear.revenue - firstYear.revenue) / firstYear.revenue) * 100
  : 0

const businessInsight =
  revenueGrowth >= 0
    ? `Revenue has grown by ${revenueGrowth.toFixed(1)}% since the first recorded financial year.`
    : `Revenue has declined by ${Math.abs(revenueGrowth).toFixed(1)}% since the first recorded financial year.`
const downloadJSON = () => {
  const data = JSON.stringify(companyData, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = 'aarohan-company-filings.json'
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
            Turn company filings into meaningful business insights.
            Explore financial performance, company milestones and
            important data observations in one place.
          </p>
        </section>

        <section className="company-card" id="overview">
          <div>
            <p className="eyebrow">COMPANY OVERVIEW</p>
            <h2>Aarohan Technologies Private Limited</h2>
            <p>Information Technology · Chennai, India</p>
          </div>
          <span className="status">Fictional Demo Company</span>
        </section>
        <div className="data-notice">
  <span>ⓘ</span>
  <p>
    Demo data: Aarohan Technologies is a fictional company.
    These financial records are created for demonstration
    and are not actual MCA filings.
  </p>
</div>

        
<section className="stats">
  <div className="stat-card">
    <p>Revenue</p>
    <h2>
      ₹ {summary.latestRevenue?.toFixed(2) ?? 'Unavailable'} Cr
    </h2>
    <span>Latest financial year</span>
  </div>

  <div className="stat-card">
    <p>Net Profit</p>
    <h2>
      {summary.latestProfit !== null
        ? `₹ ${summary.latestProfit.toFixed(2)} Cr`
        : 'Unavailable'}
    </h2>
    <span>Latest financial year</span>
  </div>

  <div className="stat-card">
    <p>Financial Years</p>
    <h2>{summary.totalYears}</h2>
    <span>Years of company records</span>
  </div>

  <div className="stat-card">
    <p>Data Observations</p>
    <h2>{anomalies.length}</h2>
    <span>Issues identified in filings</span>
  </div>
</section>


      <section className="content-section" id="financials">
  <h2>Business Performance Insight</h2>
  <p>{businessInsight}</p>
  <FinancialCharts />
</section>
        <section className="content-section" id="timeline">
  <CompanyTimeline />
</section>

       <section className="content-section" id="filings">
  <AnomalyPanel />
  <FilingTable />
</section> 
      </main>
    </div>
  )
}

export default App
