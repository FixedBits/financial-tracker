// React hooks
import {useState, useEffect, useRef} from "react";

// Global styles
import "./styles/app.css";

// Child components
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

// Root component — holds all global state for the app
function App() {
  // All transactions
  const [transactions, setTransactions] = useState([]);

  // Current filter: "all", "income", or "expense"
  const [filter, setFilter] = useState("all");

  // Tracks first render, so we don't re-save on load
  const firstRender = useRef(true);

  // Load saved transactions once on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (saved !== null) setTransactions(saved);
  }, []);

  // Save transactions whenever they change (skip first render)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add a new transaction, then clear its "new" animation flag shortly after
  const addTransaction = (transaction) => {
    setTransactions((prev) => [...prev, transaction]);

    setTimeout(() => {
      setTransactions((prev) => prev.map((t) => (t.id === transaction.id ? {...t, isNew: false} : t)));
    }, 360);
  };

  // Remove a transaction by id
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Total balance, derived from all transaction amounts
  const totalBalance = transactions.reduce((sum, t) => sum + Number(t.amount), 0);

  // Update a transaction's text/amount by id
  const editTransaction = (id, newText, newAmount) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? {...t, text: newText, amount: newAmount} : t)));
  };

  // Transactions shown, based on the current filter
  const filteredTransactions = transactions.filter((t) => {
    if (filter === "income") return t.amount >= 0;
    if (filter === "expense") return t.amount < 0;
    return true;
  });

  return (
    <div className="app">
      <h1>Financial Tracker</h1>

      <div className="summary-section">
        {/* Balance summary */}
        <Balance total={totalBalance} />

        {/* Form for adding new transactions */}
        <TransactionForm onAdd={addTransaction} />
      </div>

      {/* Filter buttons */}
      <div className="filters">
        <button className={`btn ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
          All
        </button>

        <button className={`btn ${filter === "income" ? "active" : ""}`} onClick={() => setFilter("income")}>
          Income
        </button>

        <button className={`btn ${filter === "expense" ? "active" : ""}`} onClick={() => setFilter("expense")}>
          Expense
        </button>
      </div>

      {/* Filtered transaction list */}
      <TransactionList items={filteredTransactions} onDelete={deleteTransaction} onEdit={editTransaction} />
    </div>
  );
}

export default App;
