
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function MatchDetails() {
  const { matchId } = useParams();

  const [status, setStatus] = useState("Pending");

  const matches = {
    "1": {
      provider: "Institute 2",
      receiver: "Institute 1",
      resource: "Water",
      available: "2,000 L/day",
      required: "1,500 L/day",
      score: "92%",
    },
    "2": {
      provider: "Institute 1",
      receiver: "Institute 3",
      resource: "Solar Energy",
      available: "8 kWh/day",
      required: "8 kWh/day",
      score: "87%",
    },
    "3": {
      provider: "Institute 3",
      receiver: "Institute 2",
      resource: "Recyclable Waste",
      available: "500 kg/month",
      required: "80 kg/month",
      score: "81%",
    },
  };

  const match = matches[matchId];

  if (!match) {
    return (
      <div className="resource-page">
        <h1>Match Not Found</h1>

        <Link to="/resource-market">
          ← Back to Resource Market
        </Link>
      </div>
    );
  }

  const approveExchange = () => {
    setStatus("Approved");
  };

  const rejectExchange = () => {
    setStatus("Rejected");
  };

  return (
    <div className="resource-page">

      <div className="resource-topbar">
        <Link to="/resource-market" className="back-button">
          ← Back to Resource Market
        </Link>
      </div>

      <header className="resource-header">
        <h1>Resource Exchange Match</h1>

        <p>
          Review the potential organization-to-organization
          resource exchange.
        </p>
      </header>

      {/* STATUS */}

      <section className="match-detail-panel">

        <h2>Exchange Status</h2>

        <div className="impact-list">

          <div>
            Current Status: <strong>{status}</strong>
          </div>

        </div>

      </section>

      {/* EXCHANGE */}

      <section className="exchange-section">

        <div className="exchange-organization">
          <span>Provider</span>
          <h2>{match.provider}</h2>
          <p>Organization providing the resource</p>
        </div>

        <div className="exchange-arrow">
          ↓
        </div>

        <div className="exchange-resource">
          <span>Resource</span>
          <h2>{match.resource}</h2>
          <p>{match.available} available</p>
        </div>

        <div className="exchange-arrow">
          ↓
        </div>

        <div className="exchange-organization">
          <span>Receiver</span>
          <h2>{match.receiver}</h2>
          <p>Organization requiring the resource</p>
        </div>

      </section>

      {/* MATCH ANALYSIS */}

      <section className="match-detail-panel">

        <h2>Match Analysis</h2>

        <div className="match-detail-grid">

          <div>
            <span>Available Quantity</span>
            <strong>{match.available}</strong>
          </div>

          <div>
            <span>Required Quantity</span>
            <strong>{match.required}</strong>
          </div>

          <div>
            <span>Match Score</span>
            <strong>{match.score}</strong>
          </div>

        </div>

      </section>

      {/* ENVIRONMENTAL IMPACT */}

      <section className="match-detail-panel">

        <h2>Potential Environmental Impact</h2>

        <div className="impact-list">

          <div>✓ Resource wastage can be reduced</div>

          <div>✓ Surplus resource can be reused</div>

          <div>✓ Environmental impact can be reduced</div>

          <div>✓ Organization resource demand can be satisfied</div>

        </div>

      </section>

      {/* ACTIONS */}

      <section className="match-actions">

      <button
  className="approve-button"
  onClick={approveExchange}
  disabled={status !== "Pending"}
>
  {status === "Approved"
    ? "✓ Exchange Approved"
    : "Approve Exchange"}
</button>

<button
  className="reject-button"
  onClick={rejectExchange}
  disabled={status !== "Pending"}
>
  {status === "Rejected"
    ? "✕ Exchange Rejected"
    : "Reject"}
</button>

      </section>

    </div>
  );
}

export default MatchDetails;

