import { Link, useParams } from "react-router-dom";
import "../App.css";

const instituteEnergyData = {
  "Institute 1": [
    {
      department: "Computer Centre",
      lab: "CC Lab",
      used: 420,
      expected: 300,
      equipment: [
        { name: "Computers", used: 180, expected: 140 },
        { name: "AC Units", used: 150, expected: 100 },
        { name: "Lighting", used: 30, expected: 25 },
        { name: "Servers", used: 60, expected: 35 },
      ],
    },
    {
      department: "Computer Science",
      lab: "AI Lab",
      used: 350,
      expected: 300,
      equipment: [
        { name: "Computers", used: 160, expected: 140 },
        { name: "AC Units", used: 120, expected: 100 },
        { name: "Lighting", used: 30, expected: 25 },
        { name: "Servers", used: 40, expected: 35 },
      ],
    },
    {
      department: "ECE",
      lab: "Embedded Systems Lab",
      used: 280,
      expected: 270,
      equipment: [
        { name: "Testing Equipment", used: 110, expected: 105 },
        { name: "Computers", used: 80, expected: 75 },
        { name: "AC Units", used: 60, expected: 55 },
        { name: "Lighting", used: 30, expected: 35 },
      ],
    },
    {
      department: "Mechanical",
      lab: "CAD Lab",
      used: 190,
      expected: 200,
      equipment: [
        { name: "Computers", used: 90, expected: 100 },
        { name: "AC Units", used: 50, expected: 55 },
        { name: "CAD Systems", used: 30, expected: 30 },
        { name: "Lighting", used: 20, expected: 15 },
      ],
    },
  ],

  "Institute 2": [
    {
      department: "Computer Science",
      lab: "Programming Lab",
      used: 310,
      expected: 280,
      equipment: [
        { name: "Computers", used: 170, expected: 150 },
        { name: "AC Units", used: 100, expected: 90 },
        { name: "Lighting", used: 40, expected: 40 },
      ],
    },
    {
      department: "ECE",
      lab: "VLSI Lab",
      used: 240,
      expected: 220,
      equipment: [
        { name: "Testing Equipment", used: 100, expected: 90 },
        { name: "Computers", used: 80, expected: 75 },
        { name: "AC Units", used: 60, expected: 55 },
      ],
    },
    {
      department: "Mechanical",
      lab: "Manufacturing Lab",
      used: 180,
      expected: 175,
      equipment: [
        { name: "Machines", used: 90, expected: 85 },
        { name: "AC Units", used: 50, expected: 50 },
        { name: "Lighting", used: 40, expected: 40 },
      ],
    },
  ],

  "Institute 3": [
    {
      department: "Computer Science",
      lab: "Data Science Lab",
      used: 450,
      expected: 320,
      equipment: [
        { name: "Computers", used: 220, expected: 150 },
        { name: "AC Units", used: 140, expected: 100 },
        { name: "Servers", used: 70, expected: 50 },
        { name: "Lighting", used: 20, expected: 20 },
      ],
    },
    {
      department: "ECE",
      lab: "Communication Lab",
      used: 300,
      expected: 280,
      equipment: [
        { name: "Testing Equipment", used: 120, expected: 110 },
        { name: "Computers", used: 90, expected: 85 },
        { name: "AC Units", used: 60, expected: 55 },
        { name: "Lighting", used: 30, expected: 30 },
      ],
    },
    {
      department: "Mechanical",
      lab: "Thermal Lab",
      used: 220,
      expected: 210,
      equipment: [
        { name: "Machines", used: 110, expected: 105 },
        { name: "AC Units", used: 60, expected: 55 },
        { name: "Lighting", used: 50, expected: 50 },
      ],
    },
  ],
};

function InstituteEnergy() {
    const { organization } = useParams();
    const departmentData = instituteEnergyData[organization] || [];
    const totalUsed = departmentData.reduce(
  (total, item) => total + item.used,
  0
);

const totalExpected = departmentData.reduce(
  (total, item) => total + item.expected,
  0
);

const totalExcess = totalUsed - totalExpected;

const highestWastageLab = departmentData.reduce(
  (highest, item) => {

    const currentExcess = item.used - item.expected;
    const highestExcess = highest.used - highest.expected;

    return currentExcess > highestExcess
      ? item
      : highest;

  },
  departmentData[0]
);

  return (
    <div className="resource-page">

      {/* BACK */}

      <div className="resource-topbar">

        <Link to="/" className="back-button">
          ← Back to Government Dashboard
        </Link>

      </div>

      {/* HEADER */}

      <header className="resource-header">

<h1>{organization} Energy Analysis</h1>
<p>Department & Laboratory Energy Consumption</p>
        <span>
          Identify departments and laboratories contributing to
          excessive electricity consumption.
        </span>

      </header>
            <section className="resource-cards">

        <div className="resource-card">
          <span>Total Electricity Used</span>
          <strong>{totalUsed} kWh</strong>
          <p>Current monitoring period</p>
        </div>

        <div className="resource-card">
          <span>Expected Consumption</span>
          <strong>{totalExpected} kWh</strong>
          <p>Expected usage</p>
        </div>

        <div className="resource-card">
          <span>Total Excess Usage</span>
          <strong>
            {totalExcess > 0 ? `+${totalExcess} kWh` : "No excess"}
          </strong>
          <p>Above expected consumption</p>
        </div>

        <div className="resource-card">
          <span>Highest Wastage</span>

          <strong>
            {highestWastageLab
              ? highestWastageLab.lab
              : "No data"}
          </strong>

          <p>
            {highestWastageLab
              ? `${Math.round(
                  ((highestWastageLab.used -
                    highestWastageLab.expected) /
                    highestWastageLab.expected) *
                    100
                )}% excess consumption`
              : "No data"}
          </p>
        </div>

      </section>

      {/* TABLE */}

      <section className="market-panel">
        <div className="market-panel-header">

          <h2>⚡ Department & Lab Energy Breakdown</h2>

          <p>
            Electricity consumption recorded across departments
            and laboratories.
          </p>

        </div>

        <div className="market-table-container">

          <table className="market-table">

            <thead>

              <tr>
                <th>Department</th>
                <th>Laboratory</th>
                <th>Used</th>
                <th>Expected</th>
                <th>Excess</th>
                <th>Wastage</th>
                <th>Details</th>
              </tr>

            </thead>

            <tbody>

              {departmentData.map((item, index) => {

                const excess = item.used - item.expected;

                const wastage =
                  excess > 0
                    ? Math.round(
                        (excess / item.expected) * 100
                      )
                    : 0;

                return (

                  <tr key={index}>

                    <td>{item.department}</td>

                    <td>
                      <strong>{item.lab}</strong>
                    </td>

                    <td>
                      {item.used} kWh
                    </td>

                    <td>
                      {item.expected} kWh
                    </td>

                    <td>
                      {excess > 0
                        ? `+${excess} kWh`
                        : "No excess"}
                    </td>

                    <td>
                      <strong>
                        {wastage}%
                      </strong>
                    </td>

                    <td>

                      <Link
  to={`/lab/${encodeURIComponent(organization)}/${index}`}
  className="view-button"
>
  View Details
</Link>

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      </section>
{/* ALERT */}

<section className="match-detail-panel">

  <h2>🚨 Energy Wastage Alert</h2>

  <div className="impact-list">

    <div>
      <strong>
        {highestWastageLab
          ? highestWastageLab.lab
          : "No data"}
      </strong>{" "}
      is currently the highest contributor to
      electricity wastage.
    </div>

    <div>
      Consumption is{" "}
      <strong>
        {highestWastageLab
          ? `${highestWastageLab.used -
              highestWastageLab.expected} kWh`
          : "0 kWh"}
      </strong>{" "}
      above the expected level.
    </div>

    <div>
      Current wastage level:{" "}
      <strong>
        {highestWastageLab
          ? `${Math.round(
              ((highestWastageLab.used -
                highestWastageLab.expected) /
                highestWastageLab.expected) *
                100
            )}%`
          : "0%"}
      </strong>
    </div>

    <div>
      Recommended action: inspect equipment usage,
      AC operation and laboratory operating hours.
    </div>

  </div>

</section>

    </div>
  );
}

export default InstituteEnergy;