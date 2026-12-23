import { useState } from "react";
import Modal from "react-modal";
import { CATEGORIES } from "../categories";

const EMPTY_FORM = { title: "", price: "", category: "", date: "" };

function ExpenseForm({ expense, onClose, onSubmit }) {
  const [form, setForm] = useState(
    expense
      ? {
          title: expense.title,
          price: String(expense.price),
          category: expense.category,
          date: expense.date,
        }
      : EMPTY_FORM
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      title: form.title.trim(),
      price: Number(form.price),
    });
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        aria-label="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        aria-label="Price"
        min="0.01"
        step="any"
        value={form.price}
        onChange={handleChange}
        required
      />
      <select
        name="category"
        aria-label="Category"
        value={form.category}
        onChange={handleChange}
        required
      >
        <option value="">Select category</option>
        {CATEGORIES.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <input
        type="date"
        name="date"
        aria-label="Date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <button type="submit" className="btn btn-submit">
        {expense ? "Save Changes" : "Add Expense"}
      </button>
      <button type="button" className="btn btn-cancel" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}

// The form unmounts when the modal closes, so its fields reset every time
function ExpenseModal({ isOpen, expense, onClose, onSubmit }) {
  const heading = expense ? "Edit Expense" : "Add Expenses";

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel={heading}
      className="modal"
      overlayClassName="modal-overlay"
    >
      <h2>{heading}</h2>
      <ExpenseForm expense={expense} onClose={onClose} onSubmit={onSubmit} />
    </Modal>
  );
}

export default ExpenseModal;
