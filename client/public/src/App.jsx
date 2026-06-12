import { useState, useEffect } from "react";
import { getConsultations, addConsultation } from "./api";

function App() {
  const [consultations, setConsultations] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    consultationDate: "",
    notes: "",
  });

  const loadConsultations = async () => {
    const data = await getConsultations();
    setConsultations(data);
  };

  useEffect(() => {
    loadConsultations();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addConsultation(form);

    setForm({
      patientName: "",
      doctorName: "",
      consultationDate: "",
      notes: "",
    });

    loadConsultations();
  };

  const filteredConsultations = consultations.filter((c) =>
    c.patientName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Consultation Recording Manager</h1>

      <div className="stats">
        <h3>Total Consultations: {consultations.length}</h3>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="doctorName"
          placeholder="Doctor Name"
          value={form.doctorName}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="consultationDate"
          value={form.consultationDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          placeholder="Consultation Notes"
          value={form.notes}
          onChange={handleChange}
        />

        <button type="submit">
          Add Consultation
        </button>
      </form>

      <input
        type="text"
        placeholder="Search Patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Notes</th>
          </tr>
        </thead>

        <tbody>
          {filteredConsultations.map((c) => (
            <tr key={c.id}>
              <td>{c.patientName}</td>
              <td>{c.doctorName}</td>
              <td>{c.consultationDate}</td>
              <td>{c.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;