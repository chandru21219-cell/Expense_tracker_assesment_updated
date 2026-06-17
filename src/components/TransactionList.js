function TransactionList({
  transactions,
  deleteTransaction,
  setEditingTransaction,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
})

{
  const filteredTransactions =
  transactions.filter(
    (transaction) => {

      const matchesSearch =
        transaction.text
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesCategory =
        selectedCategory ===
          'All' ||
        transaction.category ===
          selectedCategory;

      const matchesDate =
        (!startDate ||
          transaction.date >=
            startDate) &&
        (!endDate ||
          transaction.date <=
            endDate);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDate
      );
    }
  );

  return (
    <>
      <h3>
  Transaction History
  ({filteredTransactions.length})
</h3>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search transaction..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        className="search-input"
      />

      <select
  value={selectedCategory}
  onChange={(e) =>
    setSelectedCategory(
      e.target.value
    )
  }
>
  <option value="All">
    All Categories
  </option>

  <option value="Food">
    Food
  </option>

  <option value="Travel">
    Travel
  </option>

  <option value="Bills">
    Bills
  </option>

  <option value="Shopping">
    Shopping
  </option>

  <option value="Income">
    Income
  </option>

  <option value="General">
    General
  </option>
</select>
<div
  style={{
    display: 'flex',
    gap: '10px',
    margin: '15px 0',
  }}
>
  <input
    type="date"
    value={startDate}
    onChange={(e) =>
      setStartDate(
        e.target.value
      )
    }
  />

  <input
    type="date"
    value={endDate}
    onChange={(e) =>
      setEndDate(
        e.target.value
      )
    }
  />
</div>
      
      {filteredTransactions.length === 0 ? (
  <p className="empty-state">
    No transactions found.
  </p>
) : (
  <ul className="list">
    {filteredTransactions.map(
      (transaction) => (
        <li
          key={transaction.id}
          className={
            transaction.amount > 0
              ? 'plus'
              : 'minus'
          }
        >
          <div>
  <strong>{transaction.text}</strong>

  <small>
    ({transaction. category || 'General'})
  </small>
</div>


          <span>
            ₹{transaction.amount}

            <button
              className="edit-btn"
              onClick={() =>
                setEditingTransaction(
                  transaction
                )
              }
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteTransaction(
                  transaction.id
                )
              }
            >
              Delete
            </button>
          </span>
        </li>
      )
    )}
  </ul>
  
)}

    </>
  );
}

export default TransactionList;