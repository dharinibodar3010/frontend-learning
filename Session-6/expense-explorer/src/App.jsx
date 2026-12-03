
/*
Performance Test:
Without useMemo: Actual time tamare measure kari ne lakhvano.
With useMemo: 5 clicks par filtering run thatu nathi.
*/

import React, { useState, useMemo, useCallback } from "react";
import expensesData from "./data/expenses";
import ExpenseRow from "./components/ExpenseRow";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(expensesData);
  const [category, setCategory] = useState("All");
  const [clicks, setClicks] = useState(0);

  // Task 2 and Task 4: useMemo with filter timing
  const result = useMemo(() => {
    console.log("filtering");

    console.time("filter");

    const filteredExpenses = expenses.filter((expense) => {
      return category === "All" || expense.category === category;
    });

    const total = filteredExpenses.reduce((sum, expense) => {
      return sum + expense.amount;
    }, 0);

    console.timeEnd("filter");

    return {
      filteredExpenses,
      total
    };
  }, [expenses, category]);

  // Task 3: useCallback for delete function
  const handleDelete = useCallback((id) => {
    setExpenses((prev) => {
      return prev.filter((expense) => expense.id !== id);
    });
  }, []);

  return (
    <div className="container">
      <h1>Expense Explorer</h1>

      <div className="top-section">
        <div>
          <label>Select Category: </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Rent">Rent</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
          </select>
        </div>

        <button onClick={() => setClicks((prev) => prev + 1)}>
          Clicks: {clicks}
        </button>
      </div>

      <div className="summary">
        <h2>
          Total Expenses: ₹{result.total.toLocaleString("en-IN")}
        </h2>

        <p>
          Matching Expenses: {result.filteredExpenses.length}
        </p>
      </div>

      <h2>Expense List (First 50)</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Month</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {result.filteredExpenses.slice(0, 50).map((expense) => (
              <ExpenseRow
                key={expense.id}
                expense={expense}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
