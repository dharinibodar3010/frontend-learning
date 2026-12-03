
import React from "react";

function ExpenseRow({ expense, onDelete }) {
  console.log("ExpenseRow rendered:", expense.id);

  return (
    <tr>
      <td>{expense.id}</td>
      <td>{expense.category}</td>
      <td>₹{expense.amount}</td>
      <td>{expense.month}</td>
      <td>
        <button
          className="delete-btn"
          onClick={() => onDelete(expense.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default React.memo(ExpenseRow);
