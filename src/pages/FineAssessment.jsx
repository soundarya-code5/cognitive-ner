import { Link, useParams } from "react-router-dom";
import "../App.css";

const fineData = {
  "Institute 1": {
    totalFine: "₹12,500",
    riskLevel: "High",
    violations: [
      {
        resource: "Electricity Wastage",
        amount: "₹4,000",
        reason: "20% excess electricity consumption",
      },
      {
        resource: "Water Wastage",
        amount: "₹3,500",
        reason: "25% excess water consumption",
      },
      {
        resource: "Environmental Impact",
        amount: "₹3,000",
        reason: "Moderate environmental impact",
      },
      {
        resource: "Repeated Violation",
        amount: "₹2,000",
        reason: "Repeated resource wastage",
      },
    ],
  },

  "Institute 2": {
    totalFine: "₹8,200",
    riskLevel: "Medium",
    violations: [
      {
        resource: "Electricity Wastage",
        amount: "₹3,000",
        reason: "18% excess electricity consumption",
      },
      {
        resource: "Water Wastage",
        amount: "₹2,200",
        reason: "14% excess water consumption",
      },
      {
        resource: "Environmental Impact",
        amount: "₹2,000",
        reason: "Low environmental impact",
      },
      {
        resource: "Other Violation",
        amount: "₹1,000",
        reason: "Minor resource management violation",
      },
    ],
  },

  "Institute 3": {
    totalFine: "₹21,750",
    riskLevel: "High",
    violations: [
      {
        resource: "Water Wastage",
        amount: "₹7,000",
        reason: "38% excess water consumption",
      },
      {
        resource: "Electricity Wastage",
        amount: "₹5,500",
        reason: "32% excess electricity consumption",
      },
      {
        resource: "Environmental Impact",
        amount: "₹5,250",
        reason: "High environmental impact",
      },
      {
        resource: "Repeated Violation",
        amount: "₹4,000",
        reason: "Repeated high-level violations",
      },
    ],
  },
};

function FineAssessment() {
  const { organization } = useParams();

  const organizationName = organization || "Institute 1";

  const currentData =
    fineData[organizationName] || fineData["Institute 1"];

  return (
    <div className="resource-page">

      {/* TOP BAR */}
      <div className="resource-topbar">

        <Link to="/" className="back-button">
          ← Back to Government Dashboard
        </Link>

      </div>

      {/* HEADER */}
      <header className="resource-header">

        <h1>{organizationName}</h1>

        <p>Fine Assessment</p>

        <span>
          Review violations and understand how the penalty was generated.
        </span>

      </header>

      {/* SUMMARY */}
      <section className="resource-cards">

        <div className="resource-card">
          <span>Total Fine</span>
          <strong>{currentData.totalFine}</strong>
          <p>Calculated penalty amount</p>
        </div>

        <div className="resource-card">
          <span>Risk Level</span>
          <strong>{currentData.riskLevel}</strong>
          <p>Based on resource performance</p>
        </div>

        <div className="resource-card">
          <span>Total Violations</span>
          <strong>{currentData.violations.length}</strong>
          <p>Recorded violations</p>
        </div>

      </section>

      {/* FINE BREAKDOWN */}
      <section className="market-panel">

        <div className="market-panel-header">

          <h2>Fine Assessment Breakdown</h2>

          <p>
            Details of violations contributing to the final penalty.
          </p>

        </div>

        <div className="market-table-container">

          <table className="market-table">

            <thead>
              <tr>
                <th>Violation</th>
                <th>Reason</th>
                <th>Penalty</th>
              </tr>
            </thead>

            <tbody>

              {currentData.violations.map((violation, index) => (

                <tr key={index}>

                  <td>
                    <strong>{violation.resource}</strong>
                  </td>

                  <td>
                    {violation.reason}
                  </td>

                  <td>
                    <strong>{violation.amount}</strong>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* TOTAL */}
      <section className="match-detail-panel">

        <h2>💰 Final Fine Amount</h2>

        <div className="impact-list">

          <div>
            <strong>{organizationName}</strong>
          </div>

          <div>
            Total assessed penalty:
            {" "}
            <strong>{currentData.totalFine}</strong>
          </div>

          <div>
            Risk classification:
            {" "}
            <strong>{currentData.riskLevel}</strong>
          </div>

        </div>

      </section>

    </div>
  );
}

export default FineAssessment;