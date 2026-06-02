import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import "./Records.css";

const Records = () => {
  const { role } = useContext(AuthContext);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: "",
    date: "",
    notes: "",
  });

  const fetchRecords = () => {
    API.get("/records").then((res) => setRecords(res.data));
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const createRecord = async () => {
    if (!form.amount || !form.category || !form.date)
      alert("Please fill all required fields");
    if (role !== "admin") return;
    await API.post("/records", form);
    fetchRecords();
    setForm({
      amount: "",
      type: "income",
      category: "",
      date: "",
      notes: "",
    });
  };

  const deleteRecord = async (id) => {
    if (role !== "admin") return;
    await API.delete(`/records/${id}`);
    fetchRecords();
  };

  return (
    <div className="records-container">
      <h2 className="title">Records ({role})</h2>

      {/* ADMIN FORM */}
      {role === "admin" && (
        <div className="record-form">
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <input
            placeholder="Notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />

          <button onClick={createRecord}>Add Record</button>
        </div>
      )}

      {/* RECORD LIST */}
      <div className="records-list">
        {records.map((r) => (
          <div className="record-card" key={r._id}>
            <h3
              className={
                r.type === "income" ? "records-income" : "records-expense"
              }
            >
              {r.type.toUpperCase()} - ₹{r.amount}
            </h3>

            <p>
              <strong>Category:</strong> {r.category}
            </p>
            <p>
              <strong>Date:</strong> {new Date(r.date).toLocaleDateString()}
            </p>
            <p>
              <strong>Notes:</strong> {r.notes}
            </p>

            {role === "admin" && (
              <button
                className="delete-btn"
                onClick={() => deleteRecord(r._id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {role === "analyst" && (
        <p className="readonly-msg">You have read-only access</p>
      )}
    </div>
  );
};

export default Records;
