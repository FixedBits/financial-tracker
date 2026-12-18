// React hooks for state + lifecycle
import {useEffect, useState} from "react";

// Framer Motion for animations
import {motion} from "framer-motion";

// Animation settings for the list container
const listVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// Animation settings for each list item
const itemVariants = {
  initial: {opacity: 0, y: 12},
  animate: {
    opacity: 1,
    y: 0,
    transition: {duration: 0.25, ease: "easeOut"},
  },
  exit: {
    opacity: 0,
    y: -8,
    height: 0,
    marginTop: 0,
    marginBottom: 0,
    transition: {duration: 0.25, ease: "easeOut"},
  },
};

// Renders the full transaction list
function TransactionList({items, onDelete, onEdit}) {
  // Renders one transaction item
  function TransactionItem({t, onEdit}) {
    // Whether this item is in edit mode
    const [isEditing, setIsEditing] = useState(false);

    // Editable text field
    const [editText, setEditText] = useState(t.text);

    // Editable amount field
    const [editAmount, setEditAmount] = useState(t.amount);

    return (
      <motion.li variants={itemVariants} id={`t-${t.id}`} className={`transaction-item ${t.isNew ? "enter" : ""}`}>
        {/* Edit mode vs normal view */}
        {isEditing ? (
          <div className="edit-mode">
            <input className="edit-input" value={editText} onChange={(e) => setEditText(e.target.value)} />

            <input className="edit-input amount" type="number" value={editAmount} onChange={(e) => setEditAmount(Number(e.target.value))} />

            {/* Save edits, exit edit mode */}
            <button
              className="btn save-btn"
              onClick={() => {
                onEdit(t.id, editText, editAmount);
                setIsEditing(false);
              }}
            >
              Save
            </button>

            {/* Discard edits, exit edit mode */}
            <button className="btn cancel-btn" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        ) : (
          <>
            <span className="transaction-text">{t.text}</span>

            <span className={`transaction-amount ${t.amount >= 0 ? "income" : "expense"}`}>$ {t.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>

            {/* Enter edit mode */}
            <button className="btn btn-ghost" onClick={() => setIsEditing(true)}>
              Edit
            </button>
          </>
        )}

        {/* Trigger delete animation */}
        <button className="btn delete-btn" title="Delete Transaction" onClick={() => handleDelete(t.id)}>
          ×
        </button>
      </motion.li>
    );
  }

  // Slide-in animation for newly added items
  useEffect(() => {
    const elements = document.querySelectorAll(".transaction-item.enter");
    elements.forEach((el) => {
      requestAnimationFrame(() => {
        el.classList.add("enter-active");
      });
    });
  }, [items]);

  // Delete animation, then remove from state after it finishes
  const handleDelete = (id) => {
    if (!confirm("Delete this Transaction?")) return;
    const el = document.getElementById(`t-${id}`);
    if (!el) return;

    el.classList.remove("enter", "enter-active");
    el.classList.add("removing");

    setTimeout(() => {
      onDelete(id);
    }, 250);
  };

  return (
    <div className="transaction-list">
      <h2>Transactions</h2>

      {/* Empty state */}
      {items.length === 0 && <p className="empty">No transactions yet</p>}

      {/* Animated list */}
      <motion.ul variants={listVariants} initial="hidden" animate="show">
        {items.map((t) => (
          <TransactionItem t={t} key={t.id} onEdit={onEdit} />
        ))}
      </motion.ul>
    </div>
  );
}

export default TransactionList;
