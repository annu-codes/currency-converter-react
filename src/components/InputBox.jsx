import React from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  currencyOptions = [],
  selectCurrency="usd",
  amountDisable=false,
  currencyDisable=false,
  onCurrencyChange,
  className = "",
}) {
  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
      
      {/* LEFT SIDE */}
      <div className="w-1/2">
        <label className="text-black/50 mb-2 inline-block">
          {label}
        </label>

        <input
          className="outline-none w-full bg-transparent py-1.5"
          type="number"
          placeholder="Amount"
          value={amount}
          disabled={amountDisable}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-black/50 mb-2 w-full">Currency Type</p>

  <select
  className="bg-gray-100 rounded-lg px-2 py-1 outline-none w-full"
  value={selectCurrency}
  disabled={currencyDisable}
  onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
>
  {currencyOptions.map((currency) => (
    <option key={currency} value={currency}>
      {currency.toUpperCase()}
    </option>
  ))}
</select>
      </div>

    </div>
  );
}

export default InputBox;
