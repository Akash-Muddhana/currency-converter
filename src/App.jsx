import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState(null);

  async function convert() {
    if (!amount) return;

    const res = await fetch(
      `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`
    );
    const data = await res.json();

    setResult(data.rates[to]);
  }

  return (
    <div className="container">
      <div className="box">
        <h2>Currency Converter</h2>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="inputField"
        />

        <select value={from} onChange={(e) => setFrom(e.target.value)} className="inputField">
          <option>USD</option>
          <option>INR</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>JPY</option>
        </select>

        <select value={to} onChange={(e) => setTo(e.target.value)} className="inputField">
          <option>INR</option>
          <option>USD</option>
          <option>EUR</option>
          <option>GBP</option>
          <option>JPY</option>
        </select>

        <button onClick={convert} className="convertBtn">Convert</button>

        {result !== null && (
          <div className="resultText">
            {amount} {from} = {result} {to}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
