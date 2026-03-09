import { useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import { UserContext } from "../contexts/UserContext";

const API_URL = import.meta.env.VITE_API_URL;

function Dashboard() {
  const { user } = useContext(UserContext);

  const [pets, setPets] = useState([]);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("pet_name"); 
  const [sortDir, setSortDir] = useState("asc");

 
  const [petId, setPetId] = useState(""); 
  const [date, setDate] = useState(""); 
  const [time, setTime] = useState(""); 
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const fetchPets = async () => {
    try {
      const res = await axios.get(`${API_URL}/pets`, {
        withCredentials: true,
      });

      const data = res.data.data;
      const list = Array.isArray(data) ? data : data?.pets || [];

      setPets(list);

     
      if (list.length > 0 && !petId) {
        setPetId(String(list[0].id));
      }
    } catch (err) {
      setPets([]);
      setError(err?.response?.data?.message || "Failed to load pets");
    }
  };

  const fetchAppointments = async () => {
    setLoading(true);
    setError("");
    try {
      const url =
        user?.role === "admin"
          ? `${API_URL}/appointments`
          : `${API_URL}/appointments/my`;

      const res = await axios.get(url, { withCredentials: true });

      const data = res.data.data;
      const list = Array.isArray(data) ? data : data?.appointments || [];

      setAppointments(list);
    } catch (err) {
      setAppointments([]);
      setError(err?.response?.data?.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
    fetchAppointments();
  }, []);

  const filteredSorted = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = [...appointments];

    if (q) {
      list = list.filter((a) => {
        const pn = (a.pet_name || "").toLowerCase();
        const on = (a.owner_name || "").toLowerCase();
        const nt = (a.notes || "").toLowerCase();
        return pn.includes(q) || on.includes(q) || nt.includes(q);
      });
    }

    list.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      const av = a[sortBy];
      const bv = b[sortBy];

      if (sortBy === "appointment_time") {
        const ad = av ? new Date(av).getTime() : 0;
        const bd = bv ? new Date(bv).getTime() : 0;
        return (ad - bd) * dir;
      }

      const as = (av || "").toString().toLowerCase();
      const bs = (bv || "").toString().toLowerCase();
      if (as < bs) return -1 * dir;
      if (as > bs) return 1 * dir;
      return 0;
    });

    return list;
  }, [appointments, search, sortBy, sortDir]);

  const createAppointment = async () => {
    try {
      setError("");

      if (!petId || !date || !time) {
        setError("pet_id and appointment_time are required");
        return;
      }

      const appointment_time = new Date(`${date}T${time}`);

      const body = {
        pet_id: Number(petId),
        appointment_time: appointment_time.toISOString(),
        notes,
      };

      await axios.post(`${API_URL}/appointments`, body, {
        withCredentials: true,
      });


      setDate("");
      setTime("");
      setNotes("");
      setShowForm(false);

      fetchAppointments();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create appointment");
    }
  };

  const deleteAppointment = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/appointments/${id}`, {
        withCredentials: true,
      });
      fetchAppointments();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete appointment");
    }
  };

  return (
    <div className="page">
      <Header />

      <div className="container">
        <button className="add-btn" onClick={() => setShowForm((v) => !v)}>
          + Add Appointment
        </button>

        {error && <div className="alert alert--error">{error}</div>}

        {showForm && (
          <div className="card formCard">
            <div className="formGrid">
              <div className="form__row">
                <label className="label">Pet Name</label>

                <select
                  className="input"
                  value={petId}
                  onChange={(e) => setPetId(e.target.value)}
                >
                  {pets.length === 0 ? (
                    <option value="">No pets found</option>
                  ) : (
                    pets.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="form__row">
                <label className="label">Pet Owner</label>
                <input
                  className="input"
                  value={user?.username || ""}
                  disabled
                />
              </div>

              <div className="form__row">
                <label className="label">Date</label>
                <input
                  className="input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="form__row">
                <label className="label">Time</label>
                <input
                  className="input"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>

              <div className="form__row full">
                <label className="label">Appointment Notes</label>
                <textarea
                  className="textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="formActions">
                <button
                  className="btn btn--primary"
                  onClick={createAppointment}
                  disabled={pets.length === 0}
                >
                  Add Appointment
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="controls">
          <input
            className="search"
            placeholder="Search by pet, owner or notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="sortBox">
            <label className="sortLabel">Sort by:</label>

            <select
              className="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="pet_name">Pet Name</option>
              <option value="appointment_time">Date</option>
              <option value="owner_name">Owner</option>
            </select>

            <select
              className="sort"
              value={sortDir}
              onChange={(e) => setSortDir(e.target.value)}
            >
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
        </div>

        <div className="list">
          {loading ? (
            <div className="card">Loading...</div>
          ) : filteredSorted.length === 0 ? (
            <div className="card">No appointments found.</div>
          ) : (
            filteredSorted.map((a) => {
              const dt = a.appointment_time ? new Date(a.appointment_time) : null;
              const dateText = dt
                ? dt.toLocaleString(undefined, {
                    month: "short",
                    day: "2-digit",
                    hour: "numeric",
                    minute: "2-digit",
                  })
                : "";

              return (
                <div key={a.id} className="appointment">
                  <div className="appointment-left">
                    <button
                      className="delete-btn"
                      onClick={() => deleteAppointment(a.id)}
                      title="Delete"
                    >
                      Delete
                    </button>

                    <div>
                      <div className="pet-name">{a.pet_name}</div>
                   <div className="owner">
  <b>Owner:</b> {a.owner_name || user?.username || "-"}
</div>
                      <div className="notes">{a.notes}</div>
                    </div>
                  </div>

                  <div className="date">{dateText}</div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;