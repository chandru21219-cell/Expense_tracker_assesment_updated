function DashboardStats({
  transactions,
}) {
  const totalTransactions =
    transactions.length;

  const incomeTransactions =
    transactions.filter(
      (t) => t.amount > 0
    ).length;

  const expenseTransactions =
    transactions.filter(
      (t) => t.amount < 0
    ).length;

  const highestIncome =
    transactions.length > 0
      ? Math.max(
          ...transactions
            .filter(
              (t) => t.amount > 0
            )
            .map(
              (t) => t.amount
            ),
          0
        )
      : 0;

  const highestExpense =
    transactions.length > 0
      ? Math.max(
          ...transactions
            .filter(
              (t) => t.amount < 0
            )
            .map(
              (t) =>
                Math.abs(
                  t.amount
                )
            ),
          0
        )
      : 0;

      const totalExpenses =
  transactions
    .filter(
      (transaction) =>
        transaction.amount < 0
    )
    .reduce(
      (total, transaction) =>
        total +
        Math.abs(
          transaction.amount
        ),
      0
    );

    const totalIncome =
  transactions
    .filter(
      (transaction) =>
        transaction.amount > 0
    )
    .reduce(
      (total, transaction) =>
        total +
        transaction.amount,
      0
    );

  return (
    <div className="stats-container">
      <div className="stat-card">
        <h4>
          Total Transactions
        </h4>
        <p>
          {totalTransactions}
        </p>
      </div>

      <div className="stat-card">
        <h4>
          Income Transactions
        </h4>
        <p>
          {incomeTransactions}
        </p>
      </div>

      <div className="stat-card">
        <h4>
          Expense Transactions
        </h4>
        <p>
          {expenseTransactions}
        </p>
      </div>

      <div className="stat-card">
        <h4>
          Highest Income
        </h4>
        <p>
          ₹{highestIncome}
        </p>
      </div>

      <div className="stat-card">
        <h4>
          Highest Expense
        </h4>
        <p>
          ₹{highestExpense}
        </p>
      </div>
      <div className="stat-card">
  <h4>
    Total Expenses
  </h4>

  <p>
    ₹{totalExpenses}
  </p>
</div>

<div className="stat-card">
  <h4>
    Total Income
  </h4>

  <p>
    ₹{totalIncome}
  </p>
</div>
    </div>
  );
}

export default DashboardStats;