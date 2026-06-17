function Balance({
  transactions,
}) {
  const amounts =
    transactions.map(
      (transaction) =>
        transaction.amount
    );
    const balance = amounts
  .reduce(
    (acc, item) =>
      acc + item,
    0
  )
  .toFixed(2);
  return (
    <div>
      <h3>Your Balance</h3>
      <h2>₹{balance}</h2>
    </div>
  );
}

export default Balance;