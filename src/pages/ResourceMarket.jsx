
import { Link } from "react-router-dom";
import "../App.css";

const resourceNeeds = [
  {
    organization: "Institute 1",
    resource: "Water",
    quantity: "1,500 L/day",
    priority: "High",
  },
  {
    organization: "Institute 3",
    resource: "Electricity",
    quantity: "250 kWh/day",
    priority: "Medium",
  },
  {
    organization: "Institute 2",
    resource: "Recycled Paper",
    quantity: "80 kg/month",
    priority: "Low",
  },
];

const availableResources = [
  {
    organization: "Institute 2",
    resource: "Water",
    quantity: "2,000 L/day",
    status: "Available",
  },
  {
    organization: "Institute 1",
    resource: "Solar Energy",
    quantity: "8 kWh/day",
    status: "Available",
  },
  {
    organization: "Institute 3",
    resource: "Recyclable Waste",
    quantity: "500 kg/month",
    status: "Available",
  },
];

const matches = [
  {
    provider: "Institute 2",
    receiver: "Institute 1",
    resource: "Water",
    quantity: "1,500 L/day",
    match: "92%",
  },
  {
    provider: "Institute 1",
    receiver: "Institute 3",
    resource: "Solar Energy",
    quantity: "8 kWh/day",
    match: "87%",
  },
  {
    provider: "Institute 3",
    receiver: "Institute 2",
    resource: "Recyclable Waste",
    quantity: "80 kg/month",
    match: "81%",
  },
];

function ResourceMarket() {
  return (
    <div className="market-page">

      {/* HEADER */}
      <header className="market-page-header">

        <Link to="/" className="back-button">
          ← Back to Government Dashboard
        </Link>

        <h1>Resource Needs & Trade Market</h1>

        <p>
          Monitor resource demand, availability and potential
          organization-to-organization exchanges.
        </p>

      </header>

      {/* SUMMARY */}
      <section className="market-summary">

        <div className="market-summary-card">
          <span>Active Resource Needs</span>
          <strong>12</strong>
        </div>

        <div className="market-summary-card">
          <span>Available Resources</span>
          <strong>8</strong>
        </div>

        <div className="market-summary-card">
          <span>Potential Matches</span>
          <strong>5</strong>
        </div>

        <div className="market-summary-card">
          <span>Successful Exchanges</span>
          <strong>3</strong>
        </div>

      </section>

      {/* RESOURCE DEMAND */}
      <section className="market-panel">

        <div className="market-panel-header">
          <div>
            <h2>📈 Resource Demand</h2>
            <p>
              Resources currently required by organizations.
            </p>
          </div>
        </div>

        <div className="market-table-container">

          <table className="market-table">

            <thead>
              <tr>
                <th>Organization</th>
                <th>Resource</th>
                <th>Required Quantity</th>
                <th>Priority</th>
              </tr>
            </thead>

            <tbody>

              {resourceNeeds.map((need, index) => (
                <tr key={index}>

                  <td>{need.organization}</td>

                  <td>
                    <strong>{need.resource}</strong>
                  </td>

                  <td>{need.quantity}</td>

                  <td>
                    <span className={`priority ${need.priority.toLowerCase()}`}>
                      {need.priority}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* AVAILABLE RESOURCES */}
      <section className="market-panel">

        <div className="market-panel-header">
          <div>
            <h2>♻️ Available Resources</h2>
            <p>
              Surplus resources available for redistribution or exchange.
            </p>
          </div>
        </div>

        <div className="market-table-container">

          <table className="market-table">

            <thead>
              <tr>
                <th>Organization</th>
                <th>Resource</th>
                <th>Available Quantity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {availableResources.map((resource, index) => (
                <tr key={index}>

                  <td>{resource.organization}</td>

                  <td>
                    <strong>{resource.resource}</strong>
                  </td>

                  <td>{resource.quantity}</td>

                  <td>
                    <span className="available-status">
                      ● {resource.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* RESOURCE MATCHING */}
      <section className="market-panel">

        <div className="market-panel-header">
          <div>
            <h2>🔄 Resource Matching</h2>
            <p>
              Potential organization-to-organization resource exchanges.
            </p>
          </div>
        </div>

        <div className="match-grid">

          {matches.map((match, index) => (
            <div className="match-card" key={index}>

              <div className="match-top">

                <span>
                  {match.provider}
                </span>

                <strong>
                  → {match.receiver}
                </strong>

              </div>

              <h3>{match.resource}</h3>

              <p>
                Quantity: <strong>{match.quantity}</strong>
              </p>

              <div className="match-score">
                Match Score
                <strong>{match.match}</strong>
              </div>

              <Link
        to={`/match/${index + 1}`}
        className="match-button"
      >
        View Match
      </Link>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default ResourceMarket;

