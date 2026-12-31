
import { useEffect, useState } from "react";


const API = "http://localhost:5000/api/incidents";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [loading, setLoading] = useState(false);

  const fetchIncidents = async () => {
    try {
      const response = await fetch(API);
      const result = await response.json();
      setIncidents(result.data || []);
    } catch (error) {
      alert("Cannot connect to backend");
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const createIncident = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, priority })
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.message);

      setTitle("");
      setDescription("");
      setPriority("Medium");
      fetchIncidents();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      if (!response.ok) throw new Error("Update failed");

      fetchIncidents();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteIncident = async (id) => {
    if (!window.confirm("Delete this incident?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error("Delete failed");

      fetchIncidents();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>DevAlert</h1>
        <p>Smart Incident & Alert Management System</p>
      </header>

      <main>
        <section className="form-section">
          <h2>Create New Incident</h2>

          <form onSubmit={createIncident}>
            <input
              placeholder="Incident title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Describe the problem"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>

            <button disabled={loading}>
              {loading ? "Creating..." : "Create Incident"}
            </button>
          </form>
        </section>

        <section className="incidents">
          <h2>All Incidents ({incidents.length})</h2>

          {incidents.length === 0 && <p>No incidents found.</p>}

          {incidents.map((incident) => (
            <div className="incident-card" key={incident._id}>
              <h3>{incident.title}</h3>
              <p>{incident.description}</p>

              <p>
                Priority: <strong>{incident.priority}</strong>
              </p>

              <p>
                Status: <strong>{incident.status}</strong>
              </p>

              <select
                value={incident.status}
                onChange={(e) =>
                  updateStatus(incident._id, e.target.value)
                }
              >
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>

              <button
                className="delete-btn"
                onClick={() => deleteIncident(incident._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
