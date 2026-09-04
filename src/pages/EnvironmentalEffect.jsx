import { Link, useParams } from "react-router-dom";
import "../App.css";

const environmentalData = {
  "Institute 1": {
    co2: "4.8 tonnes",
    waterImpact: "32,000 L",
    wasteGenerated: "420 kg",
    pollution: "Moderate",
    score: "63 / 100",
    status: "Needs Attention",
    contributors: [
      { resource: "Electricity", percentage: "46%" },
      { resource: "Water", percentage: "27%" },
      { resource: "Fuel", percentage: "18%" },
      { resource: "Waste", percentage: "9%" },
    ],
  },

  "Institute 2": {
    co2: "3.2 tonnes",
    waterImpact: "21,000 L",
    wasteGenerated: "280 kg",
    pollution: "Low",
    score: "78 / 100",
    status: "Good",
    contributors: [
      { resource: "Electricity", percentage: "38%" },
      { resource: "Water", percentage: "30%" },
      { resource: "Fuel", percentage: "20%" },
      { resource: "Waste", percentage: "12%" },
    ],
  },

  "Institute 3": {
    co2: "6.7 tonnes",
    waterImpact: "48,000 L",
    wasteGenerated: "610 kg",
    pollution: "High",
    score: "51 / 100",
    status: "Critical",
    contributors: [
      { resource: "Water", percentage: "41%" },
      { resource: "Electricity", percentage: "35%" },
      { resource: "Fuel", percentage: "16%" },
      { resource: "Waste", percentage: "8%" },
    ],
  },
};

function EnvironmentalEffect() {
  const { organization } = useParams();

  const organizationName = organization || "Institute 1";

  const currentData =
    environmentalData[organizationName] ||
    environmentalData["Institute 1"];

  return (
    <div className="resource-page">

      {/* HEADER */}

      <div className="resource-topbar">

        <Link to="/" className="back-button">
          ← Back to Government Dashboard
        </Link>

      </div>

      <header className="resource-header">

        <h1>{organizationName}</h1>

        <p>Environmental Effect</p>

        <span>
          Monitor environmental impact caused by resource consumption
          and wastage.
        </span>

      </header>

      {/* ENVIRONMENTAL SUMMARY */}

      <section className="resource-cards">

        <div className="resource-card">

          <span>CO₂ Emissions</span>

          <strong>{currentData.co2}</strong>

          <p>Estimated carbon emissions</p>

        </div>

        <div className="resource-card">

          <span>Water Impact</span>

          <strong>{currentData.waterImpact}</strong>

          <p>Estimated water wastage</p>

        </div>

        <div className="resource-card">

          <span>Waste Generated</span>

          <strong>{currentData.wasteGenerated}</strong>

          <p>Total estimated waste</p>

        </div>

        <div className="resource-card">

          <span>Environmental Score</span>

          <strong>{currentData.score}</strong>

          <p>{currentData.status}</p>

        </div>

      </section>

      {/* ENVIRONMENTAL ANALYSIS */}

      <section className="market-panel">

        <div className="market-panel-header">

          <h2>🌱 Environmental Impact Analysis</h2>

          <p>
            Overall environmental effect based on resource consumption,
            wastage and estimated emissions.
          </p>

        </div>

        <div className="match-detail-grid">

          <div>

            <span>Carbon Emissions</span>

            <strong>{currentData.co2}</strong>

          </div>

          <div>

            <span>Water Impact</span>

            <strong>{currentData.waterImpact}</strong>

          </div>

          <div>

            <span>Pollution Level</span>

            <strong>{currentData.pollution}</strong>

          </div>

        </div>

      </section>

      {/* MAJOR CONTRIBUTORS */}

      <section className="match-detail-panel">

        <h2>📊 Major Environmental Contributors</h2>

        <p>
          Resources contributing most to the organization's
          environmental impact.
        </p>

        <div className="impact-list">

          {currentData.contributors.map((item, index) => (

            <div key={index}>

              <strong>{item.resource}</strong>

              <span>
                {" — "}
                {item.percentage}
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* RECOMMENDATIONS */}

      <section className="match-detail-panel">

        <h2>💡 Recommended Actions</h2>

        <div className="impact-list">

          <div>
            Reduce excessive electricity consumption.
          </div>

          <div>
            Monitor water usage and investigate possible leakage.
          </div>

          <div>
            Increase resource reuse and recycling.
          </div>

          <div>
            Monitor high-impact resources regularly.
          </div>

        </div>

      </section>

    </div>
  );
}

export default EnvironmentalEffect;