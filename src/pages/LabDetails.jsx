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

function LabDetails() {
  const { organization, labId } = useParams();

  const decodedOrganization = decodeURIComponent(organization);

  const labs = instituteEnergyData[decodedOrganization] || [];

  const lab = labs[Number(labId)];

  if (!lab) {
    return (
      <div className="resource-page">
        <h1>Lab Not Found</h1>

        <Link to={`/institute-energy/${organization}`}>
          ← Back to Institute Energy
        </Link>
      </div>
    );
  }

  const totalExcess = lab.used - lab.expected;

  const wastage =
    totalExcess > 0
      ? Math.round((totalExcess / lab.expected) * 100)
      : 0;

  return (
    <div className="resource-page">

      {/* BACK */}

      <div className="resource-topbar">
        <Link
          to={`/institute-energy/${organization}`}
          className="back-button"
        >
          ← Back to Institute Energy
        </Link>
      </div>

      {/* HEADER */}

      <header className="resource-header">
        <h1>⚡ {lab.lab}</h1>

        <p>{lab.department}</p>

        <span>
          Detailed electricity consumption analysis for this laboratory.
        </span>
      </header>

      {/* SUMMARY */}

      <section className="resource-cards">

        <div className="resource-card">
          <span>Total Electricity Used</span>
          <strong>{lab.used} kWh</strong>
          <p>Current consumption</p>
        </div>

        <div className="resource-card">
          <span>Expected Consumption</span>
          <strong>{lab.expected} kWh</strong>
          <p>Expected level</p>
        </div>

        <div className="resource-card">
          <span>Excess Usage</span>
          <strong>
            {totalExcess > 0
              ? `+${totalExcess} kWh`
              : "No excess"}
          </strong>
          <p>Above expected level</p>
        </div>

        <div className="resource-card">
          <span>Wastage Level</span>
          <strong>{wastage}%</strong>
          <p>Electricity wastage</p>
        </div>

      </section>

      {/* EQUIPMENT TABLE */}

      <section className="market-panel">

        <div className="market-panel-header">
          <h2>🔌 Equipment-Level Energy Breakdown</h2>

          <p>
            Electricity consumption by equipment inside {lab.lab}.
          </p>
        </div>

        <div className="market-table-container">

          <table className="market-table">

            <thead>
              <tr>
                <th>Equipment</th>
                <th>Used</th>
                <th>Expected</th>
                <th>Excess</th>
                <th>Wastage</th>
              </tr>
            </thead>

            <tbody>

              {lab.equipment.map((equipment, index) => {

                const excess =
                  equipment.used - equipment.expected;

                const equipmentWastage =
                  excess > 0
                    ? Math.round(
                        (excess / equipment.expected) * 100
                      )
                    : 0;

                return (
                  <tr key={index}>

                    <td>
                      <strong>{equipment.name}</strong>
                    </td>

                    <td>
                      {equipment.used} kWh
                    </td>

                    <td>
                      {equipment.expected} kWh
                    </td>

                    <td>
                      {excess > 0
                        ? `+${excess} kWh`
                        : "No excess"}
                    </td>

                    <td>
                      <strong>
                        {equipmentWastage}%
                      </strong>
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

      </section>

      {/* ALERT */}

      {totalExcess > 0 && (
        <section className="match-detail-panel">

          <h2>🚨 Laboratory Energy Alert</h2>

          <div className="impact-list">

            <div>
              <strong>{lab.lab}</strong> is consuming{" "}
              <strong>{totalExcess} kWh</strong> above
              the expected level.
            </div>

            <div>
              Current electricity wastage is{" "}
              <strong>{wastage}%</strong>.
            </div>

            <div>
              Equipment usage should be reviewed to
              identify unnecessary electricity consumption.
            </div>

            <div>
              Recommended action: inspect computers,
              AC units, servers and laboratory operating hours.
            </div>

          </div>

        </section>
      )}

    </div>
  );
}

export default LabDetails;