function CategorySummary({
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

  return (
    <div className="category-summary">

      <h3>
        Category-wise Expense Summary
      </h3>

      {
        Object.entries(
          categoryTotals
        ).map(
          ([category, amount]) => (

            <div
              key={category}
              className="category-item"
            >
              <span>
                {category}
              </span>

              <span>
                ₹{amount}
              </span>
            </div>
          )
        )
      }

    </div>
  );
}

export default CategorySummary;