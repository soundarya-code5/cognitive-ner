import { Link, useParams } from "react-router-dom";
import "../App.css";

const organizationData = {
  "Institute 1": {
    totalWastage: "20%",
    highestWastage: "Water",
    highestPercentage: "25%",
    excessResources: "4",
    riskLevel: "High",

    resources: [
      {
        resource: "Electricity",
        actual: "12,000 kWh",
        expected: "10,000 kWh",
        wasted: "2,000 kWh",
        percentage: "20%",
        severity: "Medium",
      },
      {
        resource: "Water",
        actual: "80,000 L",
        expected: "64,000 L",
        wasted: "16,000 L",
        percentage: "25%",
        severity: "High",
      },
      {
        resource: "Fuel",
        actual: "900 L",
        expected: "750 L",
        wasted: "150 L",
        percentage: "20%",
        severity: "Medium",
      },
      {
        resource: "Food",
        actual: "520 kg",
        expected: "500 kg",
        wasted: "20 kg",
        percentage: "4%",
        severity: "Low",
      },
    ],

    usageTrend: [
      {
        month: "Jan",
        electricity: 16,
        water: 20,
        fuel: 15,
        food: 4,
      },
      {
        month: "Feb",
        electricity: 17,
        water: 21,
        fuel: 16,
        food: 4,
      },
      {
        month: "Mar",
        electricity: 18,
        water: 22,
        fuel: 17,
        food: 5,
      },
      {
        month: "Apr",
        electricity: 19,
        water: 23,
        fuel: 18,
        food: 4,
      },
      {
        month: "May",
        electricity: 20,
        water: 25,
        fuel: 20,
        food: 4,
      },
      {
        month: "Jun",
        electricity: 21,
        water: 26,
        fuel: 21,
        food: 5,
      },
    ],
  },

  "Institute 2": {
    totalWastage: "14%",
    highestWastage: "Electricity",
    highestPercentage: "18%",
    excessResources: "3",
    riskLevel: "Medium",

    resources: [
      {
        resource: "Electricity",
        actual: "10,500 kWh",
        expected: "8,900 kWh",
        wasted: "1,600 kWh",
        percentage: "18%",
        severity: "High",
      },
      {
        resource: "Water",
        actual: "65,000 L",
        expected: "60,000 L",
        wasted: "5,000 L",
        percentage: "8%",
        severity: "Low",
      },
      {
        resource: "Fuel",
        actual: "780 L",
        expected: "700 L",
        wasted: "80 L",
        percentage: "11%",
        severity: "Medium",
      },
      {
        resource: "Food",
        actual: "510 kg",
        expected: "500 kg",
        wasted: "10 kg",
        percentage: "2%",
        severity: "Low",
      },
    ],

    usageTrend: [
      {
        month: "Jan",
        electricity: 13,
        water: 7,
        fuel: 9,
        food: 2,
      },
      {
        month: "Feb",
        electricity: 14,
        water: 7,
        fuel: 10,
        food: 2,
      },
      {
        month: "Mar",
        electricity: 15,
        water: 8,
        fuel: 10,
        food: 3,
      },
      {
        month: "Apr",
        electricity: 16,
        water: 8,
        fuel: 11,
        food: 2,
      },
      {
        month: "May",
        electricity: 18,
        water: 9,
        fuel: 11,
        food: 2,
      },
      {
        month: "Jun",
        electricity: 19,
        water: 9,
        fuel: 12,
        food: 3,
      },
    ],
  },

  "Institute 3": {
    totalWastage: "32%",
    highestWastage: "Water",
    highestPercentage: "38%",
    excessResources: "4",
    riskLevel: "High",

    resources: [
      {
        resource: "Electricity",
        actual: "15,000 kWh",
        expected: "11,500 kWh",
        wasted: "3,500 kWh",
        percentage: "30%",
        severity: "High",
      },
      {
        resource: "Water",
        actual: "95,000 L",
        expected: "69,000 L",
        wasted: "26,000 L",
        percentage: "38%",
        severity: "High",
      },
      {
        resource: "Fuel",
        actual: "1,100 L",
        expected: "850 L",
        wasted: "250 L",
        percentage: "29%",
        severity: "High",
      },
      {
        resource: "Food",
        actual: "600 kg",
        expected: "540 kg",
        wasted: "60 kg",
        percentage: "11%",
        severity: "Medium",
      },
    ],

    usageTrend: [
      {
        month: "Jan",
        electricity: 24,
        water: 30,
        fuel: 23,
        food: 9,
      },
      {
        month: "Feb",
        electricity: 25,
        water: 32,
        fuel: 24,
        food: 9,
      },
      {
        month: "Mar",
        electricity: 27,
        water: 34,
        fuel: 26,
        food: 10,
      },
      {
        month: "Apr",
        electricity: 28,
        water: 36,
        fuel: 27,
        food: 11,
      },
      {
        month: "May",
        electricity: 30,
        water: 38,
        fuel: 29,
        food: 11,
      },
      {
        month: "Jun",
        electricity: 32,
        water: 40,
        fuel: 31,
        food: 12,
      },
    ],
  },
};

function Wastage() {
  const { organization } = useParams();

  const organizationName = decodeURIComponent(
    organization || "Institute 1"
  );

  const currentData =
    organizationData[organizationName] ||
    organizationData["Institute 1"];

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

        <p>Resource Wastage</p>

        <span>
          Identify excess consumption and major sources of resource
          wastage.
        </span>
      </header>

      {/* SUMMARY CARDS */}
      <section className="resource-cards">

        <div className="resource-card">
          <span>Total Wastage</span>
          <strong>{currentData.totalWastage}</strong>
          <p>Overall resource wastage</p>
        </div>

        <div className="resource-card">
          <span>Highest Wastage</span>
          <strong>{currentData.highestWastage}</strong>
          <p>
            {currentData.highestPercentage} above expected usage
          </p>
        </div>

        <div className="resource-card">
          <span>Excess Resources</span>
          <strong>{currentData.excessResources}</strong>
          <p>Resources exceeding benchmarks</p>
        </div>

        <div className="resource-card">
          <span>Risk Level</span>
          <strong>{currentData.riskLevel}</strong>
          <p>Requires attention</p>
        </div>

      </section>

      {/* WASTAGE TABLE */}
      <section className="market-panel">

        <div className="market-panel-header">
          <h2>Resource Wastage Analysis</h2>

          <p>
            Comparison between actual consumption and expected
            consumption.
          </p>
        </div>

        <div className="market-table-container">

          <table className="market-table">

            <thead>
              <tr>
                <th>Resource</th>
                <th>Actual Usage</th>
                <th>Expected Usage</th>
                <th>Excess Usage</th>
                <th>Wastage</th>
                <th>Severity</th>
              </tr>
            </thead>

            <tbody>

              {currentData.resources.map((item, index) => (

                <tr key={index}>

                  <td>
                    <strong>{item.resource}</strong>
                  </td>

                  <td>{item.actual}</td>

                  <td>{item.expected}</td>

                  <td>{item.wasted}</td>

                  <td>
                    <strong>{item.percentage}</strong>
                  </td>

                  <td>
                    <span
                      className={`priority ${item.severity.toLowerCase()}`}
                    >
                      {item.severity}
                    </span>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* MAJOR WASTAGE SOURCE */}
      <section className="match-detail-panel">

        <h2>⚠️ Major Wastage Source</h2>

        <div className="impact-list">

          <div>
            <strong>{currentData.highestWastage}</strong> —{" "}
            {currentData.highestPercentage} wastage
          </div>

          <div>
            {currentData.highestWastage} consumption is significantly
            above the expected benchmark.
          </div>

          <div>
            Recommended Action: Investigate leakage,
            over-consumption and inefficient usage.
          </div>

        </div>

      </section>

      {/* USAGE TREND */}
      <section className="trend-section">

        <h2>📊 Resource Wastage Trend</h2>

        <p>
          Monthly wastage percentage across electricity, water,
          fuel and food.
        </p>

        {/* LEGEND */}
        <div className="trend-legend">

          <span>
            <i className="electricity-legend"></i>
            Electricity
          </span>

          <span>
            <i className="water-legend"></i>
            Water
          </span>

          <span>
            <i className="fuel-legend"></i>
            Fuel
          </span>

          <span>
            <i className="food-legend"></i>
            Food
          </span>

        </div>

        {/* TREND CHART */}
        <div className="wastage-trend-chart">

          {currentData.usageTrend.map((item, index) => {

            const maxValue = 45;

            return (
              <div
                className="wastage-trend-column"
                key={index}
              >

                <div className="wastage-bars">

                  <div
                    className="wastage-bar electricity-wastage-bar"
                    style={{
                      height: `${(item.electricity / maxValue) * 220}px`,
                    }}
                    title={`Electricity: ${item.electricity}%`}
                  >
                    {item.electricity}%
                  </div>

                  <div
                    className="wastage-bar water-wastage-bar"
                    style={{
                      height: `${(item.water / maxValue) * 220}px`,
                    }}
                    title={`Water: ${item.water}%`}
                  >
                    {item.water}%
                  </div>

                  <div
                    className="wastage-bar fuel-wastage-bar"
                    style={{
                      height: `${(item.fuel / maxValue) * 220}px`,
                    }}
                    title={`Fuel: ${item.fuel}%`}
                  >
                    {item.fuel}%
                  </div>

                  <div
                    className="wastage-bar food-wastage-bar"
                    style={{
                      height: `${(item.food / maxValue) * 220}px`,
                    }}
                    title={`Food: ${item.food}%`}
                  >
                    {item.food}%
                  </div>

                </div>

                <strong>{item.month}</strong>

              </div>
            );

          })}

        </div>

      </section>

    </div>
  );
}

export default Wastage;

