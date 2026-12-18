// React hook for local state
import {useState} from "react";

// Form for creating a new transaction
function TransactionForm({onAdd}) {
  // Text input field
  const [text, setText] = useState("");

  // Amount input field
  const [amount, setAmount] = useState("");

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
      amount: Number(amount),
      isNew: true,
    };

    onAdd(newTransaction);

    // Reset form fields
    setText("");
    setAmount("");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      {/* Description input */}
      <input type="text" placeholder="Description" value={text} onChange={(e) => setText(e.target.value)} />

      {/* Amount input */}
      <input type="text" inputMode="decimal" placeholder="Amount (e.g. 10 or -10)" value={amount} onChange={(e) => setAmount(e.target.value)} />

      {/* Submit button */}
      <button className="btn btn-primary add-btn" type="submit">
        Add
      </button>
    </form>
  );
}

export default TransactionForm;
