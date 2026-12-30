
import { detectAnomalies } from '../utils/anomalyDetection'
import companyData from '../data/companyFilings.json'

function AnomalyPanel() {
  const anomalies = detectAnomalies(companyData.filings)

  return (
    <div className="anomaly-panel">
      <h2>Data Quality & Observations</h2>

      <p>
        FileSure checks company filings for missing,
        duplicate and unusual financial information.
      </p>

      {anomalies.length === 0 ? (
        <p>No unusual records detected.</p>
      ) : (
        anomalies.map((item) => (
          <div className="anomaly-card" key={item.id}>
            <div className="anomaly-header">
              <h3>{item.type}</h3>
              <span className={item.severity.toLowerCase()}>
                {item.severity} Priority
              </span>
            </div>

            <p><strong>Financial Year:</strong> {item.year}</p>

            <p>{item.message}</p>

            <div className="recommendation">
              <strong>Recommended action:</strong>
              <p>{item.recommendation}</p>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default AnomalyPanel


