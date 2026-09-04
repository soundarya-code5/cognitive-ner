import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ResourceUsage from "./pages/ResourceUsage";
import ResourceMarket from "./pages/ResourceMarket";
import MatchDetails from "./pages/MatchDetails";
import EnvironmentalEffect from "./pages/EnvironmentalEffect";
import FineAssessment from "./pages/FineAssessment";
import InstituteEnergy from "./pages/InstituteEnergy";
import LabDetails from "./pages/LabDetails";
import "./App.css";
import Wastage from "./pages/Wastage";
const organizations = [
  {
    name: "Institute 1",
    usage: "82%",
    wastage: "20%",
    environment: "63 / 100",
    fine: "₹12,500",
  },
  {
    name: "Institute 2",
    usage: "71%",
    wastage: "14%",
    environment: "78 / 100",
    fine: "₹8,200",
  },
  {
    name: "Institute 3",
    usage: "91%",
    wastage: "32%",
    environment: "51 / 100",
    fine: "₹21,750",
  },
];
function App() {
  return (
  <BrowserRouter>
    <Routes>

      <Route
        path="/"
        element={
          <div className="app">

      {/* HEADER */}
      <header className="header">
        <div>
          <h1>Government Portal</h1>
          <p>Resource & Environmental Intelligence</p>
        </div>

        <div className="government-badge">
          Government Official
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* SUMMARY CARDS */}
        <section className="summary-grid">

          <div className="summary-card">
            <span>Total Organizations</span>
            <strong>3</strong>
          </div>

          <div className="summary-card">
            <span>High Risk Organizations</span>
            <strong>1</strong>
          </div>

          <div className="summary-card">
            <span>Total Wastage</span>
            <strong>22%</strong>
          </div>

          <div className="summary-card">
            <span>Total Fines</span>
            <strong>₹42,450</strong>
          </div>

        </section>

        {/* ORGANIZATION TABLE */}
        <section className="panel">

          <div className="panel-heading">

  <div>
    <h2>Organizations</h2>
    <p>Resource and environmental performance</p>
  </div>

  

</div>
          

          <div className="table-container">

            <table>

              <thead>
  <tr>
    <th>Organization</th>
    <th>Resource Usage</th>
    <th>Wastage</th>
    <th>Environmental Effect</th>
    <th>Fine Amount</th>
    <th>Department Energy</th>
  </tr>
</thead>

              <tbody>

                {organizations.map((organization) => (

                  <tr key={organization.name}>

                   <td className="organization-name">
  {organization.name}
                
</td>
<td>
  <Link
    to={`/resource-usage/${organization.name}`}
    className="view-button"
  >
    View
  </Link>
</td>

<td>
  <Link
    to={`/wastage/${organization.name}`}
    className="view-button"
  >
    View
  </Link>
</td>

<td>
  <Link
    to={`/environment/${organization.name}`}
    className="view-button"
  >
    View
  </Link>
</td>
<td className="fine">
  <Link
    to={`/fine/${organization.name}`}
    className="fine-link"
  >
    {organization.fine}
  </Link>
</td>

<td>
  <Link
    to={`/institute-energy/${encodeURIComponent(organization.name)}`}
    className="view-button"
  >
    ⚡ View
  </Link>
</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>

        {/* RESOURCE MARKET */}
        <section className="market-section">

          <div className="market-header">
            <div>
              <h2>Resource Needs & Trade Market</h2>
              <p>
                Monitor resource demand, availability and potential
                organization-to-organization exchanges.
              </p>
            </div>

            <Link to="/resource-market" className="market-button">
  View Market
</Link>
          </div>

          <div className="market-grid">

            <div className="market-card">
              <div className="market-icon">📈</div>
              <h3>Resource Demand</h3>
              <p>Monitor resources currently required by organizations.</p>
              <strong>12 Active Needs</strong>
            </div>

            <div className="market-card">
              <div className="market-icon">♻️</div>
              <h3>Available Resources</h3>
              <p>Resources available for redistribution or exchange.</p>
              <strong>8 Available</strong>
            </div>

            <div className="market-card">
              <div className="market-icon">🔄</div>
              <h3>Resource Matching</h3>
              <p>Find organizations that can exchange surplus resources.</p>
              <strong>5 Potential Matches</strong>
            </div>

          </div>

        </section>

      </main>

              </div>
        }
      />

      <Route
      path="/resource-usage/:organization"
      element={<ResourceUsage />}
      />
      <Route
  path="/resource-market"
  element={<ResourceMarket />}
/>
<Route
  path="/match/:matchId"
  element={<MatchDetails />}
/>
<Route
  path="/wastage/:organization"
  element={<Wastage />}
/>
<Route
  path="/environment/:organization"
  element={<EnvironmentalEffect />}
/>
<Route
  path="/fine/:organization"
  element={<FineAssessment />}
/>
<Route
  path="/institute-energy/:organization"
  element={<InstituteEnergy />}
/>
<Route
  path="/lab/:organization/:labId"
  element={<LabDetails />}
/>
    </Routes>
  </BrowserRouter>
);
}

export default App;
