// import logo from './logo.svg';
import React, {
  useState,             //Whenever transactions change, Save them so useEffect used
  useEffect,
} from 'react';
import './App.css';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpences';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import DashboardStats from './components/DashboardStats';
import ExpenseChart from './components/ExpenseChart';
import CategoryChart from './components/CategoryChart';
import CategorySummary from './components/CategorySummary';

function App() {
  // const [transactions, setTransactions] =
  //   useState([]);

  const [transactions, setTransactions] =
  useState(() => {
    const savedTransactions =
      localStorage.getItem(       
        'transactions'
      );

    return savedTransactions
      ? JSON.parse(savedTransactions)   //App loads previous transactions automatically.
      : [];
  });

  const [editingTransaction,
  setEditingTransaction] =
  useState(null); 

  const [searchTerm, setSearchTerm] =
  useState('');

  const [selectedCategory,
  setSelectedCategory] =
  useState('All');

  const [startDate, setStartDate] =
  useState('');

const [endDate, setEndDate] =
  useState('');

  const addTransaction = (transaction) => {
  setTransactions([
    transaction,
    ...transactions,
  ]);
};

useEffect(() => {
  localStorage.setItem(
    'transactions',
    JSON.stringify(transactions)  //Numbers to string
  );
}, [transactions]);

const deleteTransaction = (id) => {

  const confirmDelete =
    window.confirm(
      'Are you sure you want to delete it?'
    );

  if (!confirmDelete) {
    return;
  }

  setTransactions(
    transactions.filter(
      (transaction) =>
        transaction.id !== id
    )
  );
};

const updateTransaction = (
  updatedTransaction
) => {
  setTransactions(
    transactions.map(
      (transaction) =>
        transaction.id ===
        updatedTransaction.id
          ? updatedTransaction
          : transaction
    )
  );

  setEditingTransaction(null);
};

useEffect(() => {
  localStorage.setItem(
    'transactions',
    JSON.stringify(transactions)  //Local Storage only stores strings. (Convert objects to)
  );
}, [transactions]);               //Run effect only when transactions changes (Dependency Array)

  console.log(transactions);
  return (
    <div className="container">
      <h1>Personal Finance Tracker</h1>
      <Balance
        transactions={transactions}      //Because Balance needs access to:
      />
      <IncomeExpenses
  transactions={transactions}
      />
      <DashboardStats
  transactions={transactions}
/>

<CategorySummary
  transactions={transactions}
/>

<ExpenseChart
  transactions={transactions}
/>

<CategoryChart
  transactions={transactions}
/>

     <TransactionList
  transactions={transactions}
  deleteTransaction={deleteTransaction}
  setEditingTransaction={setEditingTransaction}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  selectedCategory={selectedCategory}
  setSelectedCategory={setSelectedCategory}
  startDate={startDate}
  setStartDate={setStartDate}
  endDate={endDate}
  setEndDate={setEndDate}
/>
      <AddTransaction
  addTransaction={addTransaction}
  editingTransaction={
    editingTransaction
  }
  updateTransaction={
    updateTransaction
  }
/>



    </div>

  );
}

export default App;
