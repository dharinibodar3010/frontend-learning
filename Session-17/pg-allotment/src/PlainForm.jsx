
import React, { useState, useRef } from "react";

function PlainForm() {
  const [fullName, setFullName] = useState("");
  const phoneRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Full Name:", fullName);
    console.log("Phone:", phoneRef.current.value);
  };

  return (
    <div className="form-container">
      <h2>PG Room Enquiry - Plain Form</h2>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <label>Phone</label>
        <input
          type="text"
          placeholder="Enter phone number"
          ref={phoneRef}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default PlainForm;
