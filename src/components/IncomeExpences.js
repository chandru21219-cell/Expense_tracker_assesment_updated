function IncomeExpenses({ transactions }) {
  // Extract all transaction amounts
  const amounts = transactions.map(
    (transaction) => transaction.amount
  );

  // Calculate total income
  const income = amounts
    .filter((amount) => amount > 0)
    .reduce(
      (acc, amount) => acc + amount,
      0
    )
    .toFixed(2);

  // Calculate total expense
  const expense = (
    amounts
      .filter((amount) => amount < 0)
      .reduce(
        (acc, amount) => acc + amount,
        0
      ) * -1
  ).toFixed(2);

  return (
    <div className="income-expense">
      <div className="card">
        <h4>Income</h4>
        <p>₹{income}</p>
      </div>

      <div className="card">
        <h4>Expense</h4>
        <p>₹{expense}</p>
      </div>
    </div>
  );
}

export default IncomeExpenses;