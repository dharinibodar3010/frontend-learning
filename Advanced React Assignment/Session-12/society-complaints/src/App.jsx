
import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp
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

  // Load Complaints
  const loadComplaints = async () => {
    try {
      const q = query(
        collection(db, "complaints"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setComplaints(data);

    } catch (error) {
      console.log("Loading Error:", error);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  // Save Complaint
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

      await loadComplaints();

      alert("Complaint saved successfully!");

    } catch (error) {
      console.log("Save Error:", error);
      setError(error.message);

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="container">

      <h1>Society Complaint Management</h1>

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

      <div className="table-box">

        <h2>Complaint List</h2>

        <table>

          <thead>
            <tr>
              <th>Flat Number</th>
              <th>Category</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>

            {complaints.map((item) => (

              <tr key={item.id}>
                <td>{item.flatNumber}</td>
                <td>{item.category}</td>
                <td>{item.status}</td>

                <td>
                  {item.createdAt
                    ? item.createdAt.toDate().toLocaleDateString()
                    : "Pending"}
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
