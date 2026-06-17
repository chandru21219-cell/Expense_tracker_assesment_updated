import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

import { Pie } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({
  transactions,
}) {
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce(
      (acc, t) =>
        acc + t.amount,
      0
    );

  const expense = Math.abs(
    transactions
      .filter((t) => t.amount < 0)
      .reduce(
        (acc, t) =>
          acc + t.amount,
        0
      )
  );

  const data = {
    labels: [
      'Income',
      'Expense',
    ],
    datasets: [
      {
        data: [
          income,
          expense,
        ],
        backgroundColor: [
          '#4CAF50',
          '#F44336',
        ],
      },
    ],
  };

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '20px auto',
      }}
    >
      <h3>
        Income vs Expense
      </h3>

      <Pie data={data} />
    </div>
  );
}

export default ExpenseChart;