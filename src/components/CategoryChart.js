import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function CategoryChart({
  transactions,
}) {
  const categoryTotals =
  transactions
    .filter(
      (transaction) =>
        transaction.amount < 0
    )
    .reduce(
      (acc, transaction) => {

        const category =
          transaction.category ||
          'General';

        const amount =
          Math.abs(
            transaction.amount
          );

        acc[category] =
          (acc[category] || 0) +
          amount;

        return acc;
      },
      {}
    );

    
    if (
  Object.keys(
    categoryTotals
  ).length === 0
) {
  return (
    <div
      className="chart-container"
    >
      <h3>
        Category-wise Expense Analysis
      </h3>

      <p>
        No expense data
        available.
      </p>
    </div>
  );
}


  const data = {
    labels:
      Object.keys(
        categoryTotals
      ),

    datasets: [
      {
        label:
          'Amount by Category',

        data:
          Object.values(
            categoryTotals
          ),

        backgroundColor: [
  '#ff6384',
  '#36a2eb',
  '#ffce56',
  '#4bc0c0',
  '#9966ff',
  '#ff9f40',
],

        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        display: true,
      },
    },
  };

  return (
    <div
      className="chart-container"
    >
      <h3>
  Category-wise Expense Analysis
</h3>

      <Bar
        data={data}
        options={options}
      />
    </div>
  );
}

export default CategoryChart;