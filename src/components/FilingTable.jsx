
import companyData from '../data/companyFilings.json'

function FilingTable() {
  const filings = companyData.filings

  return (
    <div className="filing-table-container">
      <h2>Company Filing Records</h2>

      <p>
        Original filing records used for the company analysis.
      </p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Filing ID</th>
              <th>Financial Year</th>
              <th>Revenue (₹ Cr)</th>
              <th>Net Profit (₹ Cr)</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filings.map((filing) => (
              <tr key={filing.filingId}>
                <td>{filing.filingId}</td>
                <td>{filing.financialYear}</td>
                <td>{filing.revenue}</td>
                <td>
                  {filing.netProfit === null
                    ? 'Missing'
                    : filing.netProfit}
                </td>
                <td>
                  <span className="filing-status">
                    {filing.filingStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FilingTable
