
import React from "react";
import PlainForm from "./PlainForm";
import PgForm from "./PgForm";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>PG Allotment System</h1>

      <PlainForm />

      <PgForm />
    </div>
  );
}

export default App;
