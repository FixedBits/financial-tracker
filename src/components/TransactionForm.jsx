// React hook for local state
import {useState} from "react";

// Form for creating a new transaction
function TransactionForm({onAdd}) {
  // Text input field
  const [text, setText] = useState("");

  // Amount input field
  const [amount, setAmount] = useState("");

  // Type of transaction: "income" or "expense"
  const [type, setType] = useState("expense");

  // Runs when the user clicks "Add"
  const handleSubmit = (e) => {
    e.preventDefault();

    // Require both fields, and a valid number
    if (!text || !amount) return;
    if (Number.isNaN(Number(amount))) return;

    // Build and send the new transaction up to the parent
    const newTransaction = {
      id: Date.now(),
      text,
      amount: type === "expense" ? -Math.abs(Number(amount)) : Math.abs(Number(amount)),
      isNew: true,
    };

    onAdd(newTransaction);

    // Reset form fields
    setText("");
    setAmount("");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      {/* Description */}
      <input type="text" placeholder="Description" value={text} onChange={(e) => setText(e.target.value)} />
      {/* Amount */}
      <input type="text" inputMode="decimal" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      {/* Expense/Income buttons */}
      <div className="transaction-type-btns">
        <button className={`btn expense-btn ${type === "expense" ? "active" : ""}`} type="button" onClick={() => setType("expense")}>
          Expense
        </button>
        <button className={`btn income-btn ${type === "income" ? "active" : ""}`} type="button" onClick={() => setType("income")}>
          Income
        </button>
      </div>
      {/* Submit */}
      <button className="btn btn-primary add-btn" type="submit">
        Add
      </button>
    </form>
  );
}

export default TransactionForm;
