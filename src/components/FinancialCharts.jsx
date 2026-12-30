
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts'

import companyData from '../data/companyFilings.json'
import { getEffectiveFilings } from '../utils/financialCalculations'

function FinancialCharts() {
  const chartData = getEffectiveFilings(companyData.filings).map(
    (filing) => ({
      year: filing.financialYear,
      revenue: filing.revenue,
      profit: filing.netProfit
    })
  )

  return (
    <div className="chart-container">
      <h2>Revenue vs Net Profit</h2>
      <p>Financial performance across five financial years</p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="revenue" fill="#3858a6" name="Revenue (₹ Cr)" />
          <Bar dataKey="profit" fill="#22a06b" name="Net Profit (₹ Cr)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FinancialCharts
