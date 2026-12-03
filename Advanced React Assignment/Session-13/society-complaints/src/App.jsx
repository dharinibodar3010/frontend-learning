
import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  query,
  orderBy,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from "firebase/firestore";

import { db } from "./firebase";

import "./App.css";

function App() {

  const [flatNumber, setFlatNumber] = useState("");
  const [category, setCategory] = useState("Water");
  const [description, setDescription] = useState("");

  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Real-time Complaint List
  useEffect(() => {

    const q = query(
      collection(db, "complaints"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {

        const data = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }));

        setComplaints(data);

      },
      (error) => {
        console.log("Snapshot Error:", error);
      }
    );

    return () => unsubscribe();

  }, []);

  // Add Complaint
  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    const flatPattern = /^[A-Z]-[0-9]{3}$/;

    if (!flatPattern.test(flatNumber)) {
      setError("Flat number must be like B-204");
      return;
    }

    if (description.trim().length < 10) {
      setError("Description must be at least 10 characters");
      return;
    }

    setLoading(true);

    try {

      await addDoc(collection(db, "complaints"), {
        flatNumber: flatNumber,
        category: category,
        description: description,
        status: "Open",
        createdAt: serverTimestamp()
      });

      setFlatNumber("");
      setCategory("Water");
      setDescription("");

      alert("Complaint saved successfully!");

    } catch (error) {

      console.log(error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  // Mark Resolved
  const handleResolve = async (id) => {

    try {

      await updateDoc(doc(db, "complaints", id), {
        status: "Resolved",
        resolvedAt: serverTimestamp()
      });

    } catch (error) {
      console.log("Update Error:", error);
      alert(error.message);
    }
  };

  // Delete Complaint
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this complaint?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteDoc(doc(db, "complaints", id));

    } catch (error) {
      console.log("Delete Error:", error);
      alert(error.message);
    }
  };

  // Summary Counts
  const openCount = complaints.filter(
    (item) => item.status === "Open"
  ).length;

  const resolvedCount = complaints.filter(
    (item) => item.status === "Resolved"
  ).length;

  return (

    <div className="container">

      <h1>Society Complaint Management</h1>

      {/* Summary Bar */}
      <div className="summary">

        <div className="summary-card open-card">
          <h3>Open Complaints</h3>
          <h2>{openCount}</h2>
        </div>

        <div className="summary-card resolved-card">
          <h3>Resolved Complaints</h3>
          <h2>{resolvedCount}</h2>
        </div>

      </div>

      {/* Complaint Form */}
      <div className="form-box">

        <h2>Submit Complaint</h2>

        <form onSubmit={handleSubmit}>

          <label>Flat Number</label>

          <input
            type="text"
            placeholder="Example: B-204"
            value={flatNumber}
            onChange={(e) => setFlatNumber(e.target.value)}
          />

          <label>Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Water">Water</option>
            <option value="Lift">Lift</option>
            <option value="Parking">Parking</option>
            <option value="Noise">Noise</option>
          </select>

          <label>Description</label>

          <textarea
            placeholder="Enter complaint description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Submit Complaint"}
          </button>

        </form>

      </div>

      {/* Complaint List */}
      <div className="table-box">

        <h2>Complaint List</h2>

        <table>

          <thead>
            <tr>
              <th>Flat Number</th>
              <th>Category</th>
              <th>Description</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {complaints.map((item) => (

              <tr key={item.id}>

                <td>{item.flatNumber}</td>

                <td>{item.category}</td>

                <td>{item.description}</td>

                <td>
                  <span className={
                    item.status === "Resolved"
                      ? "status-resolved"
                      : "status-open"
                  }>
                    {item.status}
                  </span>
                </td>

                <td>
                  {item.createdAt
                    ? item.createdAt.toDate().toLocaleDateString()
                    : "Pending"}
                </td>

                <td>

                  {item.status !== "Resolved" && (

                    <button
                      className="resolve-btn"
                      onClick={() => handleResolve(item.id)}
                    >
                      Mark Resolved
                    </button>

                  )}

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        {complaints.length === 0 && (
          <p>No complaints found.</p>
        )}

      </div>

    </div>

  );

}

export default App;
