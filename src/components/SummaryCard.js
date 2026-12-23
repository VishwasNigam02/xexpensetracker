function SummaryCard({ label, amount, variant, buttonText, onClick }) {
  return (
    <div className="card">
      <h3>
        {label}: <span className={`amount-${variant}`}>₹{amount}</span>
      </h3>
      <button type="button" className={`btn btn-${variant}`} onClick={onClick}>
        {buttonText}
      </button>
    </div>
  );
}

export default SummaryCard;
