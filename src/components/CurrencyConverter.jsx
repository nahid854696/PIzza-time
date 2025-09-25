const CurrencyConverter = ({ dollars }) => {
  // Exchange rate: 1 USD = 119 BDT (approximate current rate)
  const EXCHANGE_RATE = 119;

  const convertToTaka = (usd) => {
    return (usd * EXCHANGE_RATE).toFixed(2);
  };

  return (
    <div className="currency-converter">
      <p>Equivalent in BDT: ৳ {convertToTaka(dollars)}</p>
    </div>
  );
};

export default CurrencyConverter;