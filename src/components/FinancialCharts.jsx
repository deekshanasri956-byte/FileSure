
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

function FinancialCharts({ filings }) {
  const chartData = filings.map((filing) => ({
    year: filing.financial_year,
    revenue: filing.revenueCrores,
    profit: filing.profitCrores
  }))

  return (
    <div className="chart-container">
      <h2>Revenue vs Net Profit</h2>
      <p>Financial performance across recorded financial years</p>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip
            formatter={(value) => `₹ ${Number(value).toFixed(3)} Cr`}
          />
          <Legend />
          <Bar
            dataKey="revenue"
            fill="#3858a6"
            name="Revenue (₹ Cr)"
          />
          <Bar
            dataKey="profit"
            fill="#22a06b"
            name="Net Profit (₹ Cr)"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default FinancialCharts
