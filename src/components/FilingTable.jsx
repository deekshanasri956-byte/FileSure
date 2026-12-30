
function FilingTable({ filings }) {
  return (
    <div className="filing-table-container">
      <h2>Company Filing Records</h2>

      <p>
        Original records supplied by FileSure, including financial
        and non-financial company events.
      </p>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Filing ID</th>
              <th>Filing Type</th>
              <th>Date Filed</th>
              <th>Financial Year</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {filings.map((filing, index) => (
              <tr key={`${filing.id}-${index}`}>
                <td>{filing.id}</td>
                <td>{filing.form}</td>
                <td>{filing.filed}</td>
                <td>{filing.financial_year || '—'}</td>

                <td>
                  {filing.form === 'Accounts'
                    ? `Revenue: ${filing.revenue} ${filing.unit}, Profit: ${filing.profit} ${filing.unit}`
                    : filing.form === 'Incorporation'
                    ? `Capital: ₹ ${filing.capital_inr}`
                    : filing.form === 'Share allotment'
                    ? `Shares: ${filing.shares}, Raised: ₹ ${filing.raised_inr}`
                    : filing.form === 'Loan registered' ||
                      filing.form === 'Loan repaid'
                    ? `Lender: ${filing.lender}, Amount: ₹ ${filing.amount_inr}`
                    : filing.name
                    ? `Director: ${filing.name}`
                    : filing.shareholders !== undefined
                    ? `Shareholders: ${filing.shareholders}`
                    : 'Additional filing information'}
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
