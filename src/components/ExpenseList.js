import { FiEdit2, FiXCircle } from "react-icons/fi";
import { getCategory } from "../categories";

function ExpenseList({ expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="panel">
        <p className="empty">No transactions!</p>
      </div>
    );
  }

  return (
    <ul className="panel expense-list">
      {expenses.map((expense) => {
        const { Icon, label } = getCategory(expense.category);
        return (
          <li key={expense.id} className="expense">
            <span className="expense-icon" title={label}>
              <Icon aria-hidden="true" />
            </span>
            <div className="expense-info">
              <p>{expense.title}</p>
              <p className="expense-date">{expense.date}</p>
            </div>
            <span className="expense-price">₹{expense.price}</span>
            <button
              type="button"
              className="icon-btn delete"
              aria-label={`Delete ${expense.title}`}
              onClick={() => onDelete(expense)}
            >
              <FiXCircle aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn edit"
              aria-label={`Edit ${expense.title}`}
              onClick={() => onEdit(expense)}
            >
              <FiEdit2 aria-hidden="true" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default ExpenseList;
