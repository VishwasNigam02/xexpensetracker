import { useState } from "react";
import Modal from "react-modal";

function IncomeForm({ onClose, onSubmit }) {
  const [amount, setAmount] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(Number(amount));
  };

  return (
    <form className="income-form" onSubmit={handleSubmit}>
      <input
        type="number"
        placeholder="Income Amount"
        aria-label="Income Amount"
        min="0.01"
        step="any"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        required
      />
      <button type="submit" className="btn btn-submit">
        Add Balance
      </button>
      <button type="button" className="btn btn-cancel" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}

// The form unmounts when the modal closes, so it always opens empty
function IncomeModal({ isOpen, onClose, onSubmit }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Add Balance"
      className="modal"
      overlayClassName="modal-overlay"
    >
      <h2>Add Balance</h2>
      <IncomeForm onClose={onClose} onSubmit={onSubmit} />
    </Modal>
  );
}

export default IncomeModal;
