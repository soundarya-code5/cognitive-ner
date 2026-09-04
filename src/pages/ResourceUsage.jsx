
import { useParams, Link } from "react-router-dom";
import "../App.css";

const organizationData = {
  "Institute 1": {
    electricity: "82%",
    water: "61%",
    fuel: "70%",
    food: "48%",

    currentUsage: "82%",
    expectedUsage: "70%",
    excessUsage: "12%",
    efficiency: "78 / 100",

    trend: [
      { month: "Jan", electricity: 72, water: 55, fuel: 65, food: 43 },
      { month: "Feb", electricity: 75, water: 57, fuel: 66, food: 44 },
      { month: "Mar", electricity: 77, water: 59, fuel: 68, food: 45 },
      { month: "Apr", electricity: 79, water: 60, fuel: 69, food: 46 },
      { month: "May", electricity: 81, water: 61, fuel: 70, food: 47 },
      { month: "Jun", electricity: 82, water: 61, fuel: 70, food: 48 },
    ],
  },

  "Institute 2": {
    electricity: "71%",
    water: "55%",
    fuel: "62%",
    food: "45%",

    currentUsage: "71%",
    expectedUsage: "68%",
    excessUsage: "3%",
    efficiency: "86 / 100",

    trend: [
      { month: "Jan", electricity: 60, water: 48, fuel: 55, food: 40 },
      { month: "Feb", electricity: 63, water: 50, fuel: 57, food: 41 },
      { month: "Mar", electricity: 65, water: 52, fuel: 59, food: 42 },
      { month: "Apr", electricity: 67, water: 53, fuel: 60, food: 43 },
      { month: "May", electricity: 69, water: 54, fuel: 61, food: 44 },
      { month: "Jun", electricity: 71, water: 55, fuel: 62, food: 45 },
    ],
  },

  "Institute 3": {
    electricity: "91%",
    water: "78%",
    fuel: "85%",
    food: "55%",

    currentUsage: "91%",
    expectedUsage: "70%",
    excessUsage: "21%",
    efficiency: "58 / 100",

    trend: [
      { month: "Jan", electricity: 70, water: 65, fuel: 72, food: 48 },
      { month: "Feb", electricity: 75, water: 68, fuel: 75, food: 49 },
      { month: "Mar", electricity: 79, water: 71, fuel: 78, food: 51 },
      { month: "Apr", electricity: 83, water: 73, fuel: 81, food: 52 },
      { month: "May", electricity: 87, water: 76, fuel: 83, food: 54 },
      { month: "Jun", electricity: 91, water: 78, fuel: 85, food: 55 },
    ],
  },
};

function ResourceUsage() {
  const { organization } = useParams();

  const organizationName = decodeURIComponent(
    organization || "Institute 1"
  );

  const data =
    organizationData[organizationName] ||
    organizationData["Institute 1"];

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

        <div>

          <h1>{organizationName}</h1>

          <p>Resource Usage</p>

          <span>
            Monitor consumption, efficiency and resource trends
            for this institution.
          </span>

        </div>

      </header>


      {/* RESOURCE CARDS */}

      <section className="resource-cards">

        <div className="resource-card">
          <span>⚡ Electricity</span>
          <strong>{data.electricity}</strong>
          <p>Current usage</p>
        </div>

        <div className="resource-card">
          <span>💧 Water</span>
          <strong>{data.water}</strong>
          <p>Current usage</p>
        </div>

        <div className="resource-card">
          <span>⛽ Fuel</span>
          <strong>{data.fuel}</strong>
          <p>Current usage</p>
        </div>

        <div className="resource-card">
          <span>🍱 Food</span>
          <strong>{data.food}</strong>
          <p>Current usage</p>
        </div>

      </section>


      {/* ANALYSIS */}

      <section className="resource-analysis">

        <div className="analysis-header">

          <h2>Resource Usage Analysis</h2>

          <p>
            Comparison between current consumption and expected
            usage for {organizationName}.
          </p>

        </div>

        <div className="analysis-grid">

          <div className="analysis-card">
            <span>Current Usage</span>
            <strong>{data.currentUsage}</strong>
          </div>

          <div className="analysis-card">
            <span>Expected Usage</span>
            <strong>{data.expectedUsage}</strong>
          </div>

          <div className="analysis-card">
            <span>Excess Usage</span>
            <strong>{data.excessUsage}</strong>
          </div>

          <div className="analysis-card">
            <span>Efficiency Score</span>
            <strong>{data.efficiency}</strong>
          </div>

        </div>

      </section>


      {/* RESOURCE USAGE TREND */}

      <section className="trend-section">

        <h2>📈 Resource Usage Trend</h2>

        <p>
          Monthly consumption trend for {organizationName}.
        </p>

        {/* LEGEND */}

        <div className="trend-legend">

          <span>⚡ Electricity</span>

          <span>💧 Water</span>

          <span>⛽ Fuel</span>

          <span>🍱 Food</span>

        </div>


        {/* TREND TABLE */}

        <div className="market-table-container">

          <table className="market-table">

            <thead>

              <tr>

                <th>Month</th>

                <th>⚡ Electricity</th>

                <th>💧 Water</th>

                <th>⛽ Fuel</th>

                <th>🍱 Food</th>

              </tr>

            </thead>

            <tbody>

              {data.trend.map((item) => (

                <tr key={item.month}>

                  <td>
                    <strong>{item.month}</strong>
                  </td>

                  <td>{item.electricity}%</td>

                  <td>{item.water}%</td>

                  <td>{item.fuel}%</td>

                  <td>{item.food}%</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* VISUAL BARS */}

        <div className="trend-bars">

          {data.trend.map((item) => (

            <div
              className="trend-month"
              key={item.month}
            >

              <strong>{item.month}</strong>

              <div className="resource-bar-group">

                <div
                  className="resource-bar electricity-bar"
                  style={{
                    height: `${item.electricity * 2}px`,
                  }}
                  title={`Electricity: ${item.electricity}%`}
                >
                  {item.electricity}%
                </div>

                <div
                  className="resource-bar water-bar"
                  style={{
                    height: `${item.water * 2}px`,
                  }}
                  title={`Water: ${item.water}%`}
                >
                  {item.water}%
                </div>

                <div
                  className="resource-bar fuel-bar"
                  style={{
                    height: `${item.fuel * 2}px`,
                  }}
                  title={`Fuel: ${item.fuel}%`}
                >
                  {item.fuel}%
                </div>

                <div
                  className="resource-bar food-bar"
                  style={{
                    height: `${item.food * 2}px`,
                  }}
                  title={`Food: ${item.food}%`}
                >
                  {item.food}%
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default ResourceUsage;

