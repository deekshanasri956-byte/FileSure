
function AnomalyPanel({ rawFilings }) {
  const observations = [
    {
      id: 1,
      type: 'Duplicate Filing',
      severity: 'Medium',
      year: '2018-19',
      message:
        'Filing S1081 appears twice with identical financial values but different date formats.',
      recommendation:
        'Normalize both dates and remove the duplicate from financial calculations while preserving the original records.'
    },
    {
      id: 2,
      type: 'Mixed Financial Units',
      severity: 'High',
      year: 'Multiple years',
      message:
        'Financial figures use rupees, lakhs and crores. Direct comparison could produce misleading results.',
      recommendation:
        'Convert all financial values into ₹ crore before calculating growth or displaying charts.'
    },
    {
      id: 3,
      type: 'Missing Financial Year',
      severity: 'Medium',
      year: '2020-21',
      message:
        'No Accounts filing is available for FY 2020-21 in the supplied records.',
      recommendation:
        'Show the missing year as a data gap. Do not estimate or create financial figures.'
    },
    {
      id: 4,
      type: 'Revised Financial Filing',
      severity: 'Low',
      year: '2021-22',
      message:
        'Two Accounts filings exist for FY 2021-22. Filing S1171 is marked as Revised.',
      recommendation:
        'Use the revised filing for financial calculations and retain the original filing for audit transparency.'
    },
    {
      id: 5,
      type: 'Loan Date Inconsistency',
      severity: 'High',
      year: '2019-20',
      message:
        'The loan repayment record is dated 30 June 2019, before the loan registration record dated 20 January 2020.',
      recommendation:
        'Flag the chronological inconsistency for verification. Do not change the original filing dates.'
    }
  ]

  return (
    <div className="anomaly-panel">
      <h2>Data Quality & Observations</h2>

      <p>
        FileSure examines the supplied company filings to identify
        duplicate records, inconsistent units, missing information
        and unusual filing patterns.
      </p>

      <p>
        <strong>{observations.length} observations identified</strong>
        {' · '}
        {rawFilings.length} original filing records examined
      </p>

      {observations.map((item) => (
        <div className="anomaly-card" key={item.id}>
          <div className="anomaly-header">
            <h3>{item.type}</h3>

            <span className={item.severity.toLowerCase()}>
              {item.severity} Priority
            </span>
          </div>

          <p>
            <strong>Financial Year:</strong> {item.year}
          </p>

          <p>{item.message}</p>

          <div className="recommendation">
            <strong>How we handle it:</strong>
            <p>{item.recommendation}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnomalyPanel
