
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/incidents";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchIncidents = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load incidents");
      }

      const result = await response.json();

      // Correctly read incidents from your backend response
      setIncidents(result.data || []);
      setError("");
    } catch (err) {
      setError("Unable to connect to the server. Please check your backend.");
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const createIncident = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Please enter both title and description.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          priority
        })
      });

      if (!response.ok) {
        throw new Error("Failed to create incident");
      }

      setTitle("");
      setDescription("");
      setPriority("Medium");
      setError("");

      await fetchIncidents();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      await fetchIncidents();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteIncident = async (id) => {
    if (!window.confirm("Are you sure you want to delete this incident?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete incident");
      }

      await fetchIncidents();
    } catch (err) {
      setError(err.message);
    }
  };

  const total = incidents.length;
  const open = incidents.filter(i => i.status === "Open").length;
  const progress = incidents.filter(i => i.status === "In Progress").length;
  const resolved = incidents.filter(i => i.status === "Resolved").length;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">D</span>
          <span>DevAlert</span>
        </div>

        <p className="nav-heading">WORKSPACE</p>
        <a className="nav-link active" href="#dashboard">▦ Dashboard</a>
        <a className="nav-link" href="#incidents">◷ All Incidents</a>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">DA</div>
            <div>
              <strong>DevAlert Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <h1>Incident Dashboard</h1>
            <p className="subtitle">
              Monitor and manage your application incidents.
            </p>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            Incident monitoring
          </div>
        </header>

        <section className="stats-grid" id="dashboard">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Incidents</span><span>▦</span>
            </div>
            <h2>{total}</h2>
            <small>All recorded incidents</small>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Open</span><span>◷</span>
            </div>
            <h2>{open}</h2>
            <small>Awaiting attention</small>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>In Progress</span><span>↻</span>
            </div>
            <h2>{progress}</h2>
            <small>Currently being handled</small>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Resolved</span><span>✓</span>
            </div>
            <h2>{resolved}</h2>
            <small>Successfully completed</small>
          </div>
        </section>

        {error && <div className="error-message">{error}</div>}

        <section className="content-grid">
          <div className="panel create-panel">
            <div className="panel-heading">
              <div>
                <h2>Create New Incident</h2>
                <p>Report a new technical issue.</p>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={createIncident}>
              <label>Incident title</label>
              <input
                type="text"
                placeholder="e.g. Login page not working"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Describe the issue in detail..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows="4"
                required
              />

              <label>Priority level</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>

              <button
                className="primary-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating..." : "+ Create Incident"}
              </button>
            </form>
          </div>

          <div className="panel overview-panel">
            <div className="panel-heading">
              <div>
                <h2>Incident Overview</h2>
                <p>Current incident distribution.</p>
              </div>
            </div>

            <div className="overview-row">
              <span>Open</span><strong>{open}</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill open-fill"
                style={{ width: `${total ? open / total * 100 : 0}%` }}
              ></div>
            </div>

            <div className="overview-row">
              <span>In Progress</span><strong>{progress}</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill progress-fill-blue"
                style={{ width: `${total ? progress / total * 100 : 0}%` }}
              ></div>
            </div>

            <div className="overview-row">
              <span>Resolved</span><strong>{resolved}</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill resolved-fill"
                style={{ width: `${total ? resolved / total * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </section>

        <section className="panel incidents-panel" id="incidents">
          <div className="panel-heading incident-heading">
            <div>
              <h2>All Incidents</h2>
              <p>Review and manage reported technical issues.</p>
            </div>
            <span className="count-badge">{total} incidents</span>
          </div>

          {incidents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h3>No incidents found</h3>
              <p>New incidents will appear here when reported.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>INCIDENT</th>
                    <th>PRIORITY</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {incidents.map(incident => (
                    <tr key={incident._id}>
                      <td>
                        <strong>{incident.title}</strong>
                        <small className="description-cell">
                          {incident.description}
                        </small>
                      </td>

                      <td>
                        <span
                          className={`priority-badge ${incident.priority?.toLowerCase()}`}
                        >
                          {incident.priority}
                        </span>
                      </td>

                      <td>
                        <select
                          className={`status-select ${incident.status?.toLowerCase().replace(" ", "-")}`}
                          value={incident.status || "Open"}
                          onChange={e =>
                            updateStatus(incident._id, e.target.value)
                          }
                        >
                          <option>Open</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="delete-button"
                          onClick={() => deleteIncident(incident._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer>
          © 2026 DevAlert · Smart Incident & Alert Management System
        </footer>
      </main>
    </div>
  );
}

export default App;
