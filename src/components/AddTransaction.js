import {
  useState,
  useEffect,
} from 'react';

function AddTransaction({
  addTransaction,
  editingTransaction,
  updateTransaction,
}) {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] =
  useState('General');
  
  const [transactionType,
  setTransactionType] =
  useState('expense');

  const [date, setDate] =
  useState(                       //Creates today's date automatically:
    new Date()
      .toISOString()
      .split('T')[0]
  );

  const [error, setError] =
useState('');
  
  useEffect(() => {
  if (editingTransaction) {
    setText(editingTransaction.text);

    setAmount(
  Math.abs(
    editingTransaction.amount
  )
);

    setCategory(
      editingTransaction.category ||
      'General'
    );

    setDate(
      editingTransaction.date ||
      new Date()
        .toISOString()
        .split('T')[0]
    );

    setTransactionType(
      editingTransaction.amount < 0
        ? 'expense'
        : 'income'
    );
  }
}, [editingTransaction]);
  

  // Form submit handler
  const onSubmit = (e) => {
  e.preventDefault();

  setError('');

  if (!text.trim()) {
    setError(
      'Description is required'
    );
    return;
  }

  if (
    !amount ||
    Number(amount) <= 0
  ) {
    setError(
      'Amount must be greater than 0. Negative numbers are not allowed.'
    );
    return;
  }

  if (editingTransaction) {
    updateTransaction({
  id: editingTransaction.id,
  text,
  amount:
  transactionType ===
  'expense'
    ? -Math.abs(
        Number(amount)
      )
    : Math.abs(
        Number(amount)
      ),
  category,
  date,
});
  } else {
    addTransaction({
  id: Date.now(),
  text,
  amount:
  transactionType ===
  'expense'
    ? -Math.abs(
        Number(amount)
      )
    : Math.abs(
        Number(amount)
      ),
  category,
  date,
});
  }

  setText('');
  setAmount('');
  setCategory('General');
  setTransactionType(
  'expense'
);
  setDate(
  new Date()
    .toISOString()
    .split('T')[0]
);
};


  return (
    <>
      {/* Live Preview (for debugging)
      <p>Description: {text}</p>
      <p>Amount: {amount}</p>
      */}

      <h3>Add Transaction</h3>

{
  error && (
    <p className="error-message">
      {error}
    </p>
  )
}

      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label>Description</label>

          <input
            type="text"
            placeholder="Enter description"
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
          />
        </div>

        <div className="form-control">
          <label>Amount</label>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
          />
        </div>
        
        <div className="form-control">
  <label>Date</label>

  <input
    type="date"
    value={date}
    onChange={(e) =>
      setDate(e.target.value)
    }
  />
</div>
<div className='container'>
  <label>
    <input
      type="radio"
      value="income"
      checked={
        transactionType ===
        'income'
      }
      onChange={(e) =>
        setTransactionType(
          e.target.value
        )
      }
    />

    Income
  </label>

  <label
    style={{
      marginLeft: '15px',
    }}
  >
    <input
      type="radio"
      value="expense"
      checked={
        transactionType ===
        'expense'
      }
      onChange={(e) =>
        setTransactionType(
          e.target.value
        )
      }
    />

    Expense
  </label>
</div>
            <div className="form-control">
  <label>Category</label>

  <select
    value={category}
    onChange={(e) =>
      setCategory(e.target.value)
    }
  >
    <option value="General">
      General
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
  </select>
</div>
        <button
  className="btn"
  type="submit"
>
  {editingTransaction
    ? 'Update Transaction'
    : 'Add Transaction'}
</button>
      </form>
      
      
    </>
  );
}

export default AddTransaction;