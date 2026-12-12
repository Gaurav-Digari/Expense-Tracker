import { useState } from "react";

export default function Transaction({ setTransactions }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");

  const handleInput = (event) => {
    if (event.target.name === "name") {
      setName(event.target.value);
    } else if (event.target.name === "amount") {
      setAmount(event.target.value);
    } else if (event.target.name === "transaction") {
      setType(event.target.value);
    }
  };

  const handleTransaction = () => {
    setTransactions((prev) => [
      ...prev,
      {
        name: name,
        amount: Number(amount),
        type: type,
      },
    ]);
    setName("");
    setAmount("");
    setType("");
  };

  return (
    <div className="tcontainer">
      <h2>Add Transaction</h2>
      <p style={{ color: "#5D5D5D" }}>Transaction name</p>
      <input
        type="text"
        value={name}
        onChange={handleInput}
        className="inp"
        name="name"
        placeholder="e.g. Shopping, Salary"
      />

      <p style={{ color: "#5D5D5D" }}>Amount (₹)</p>
      <input
        onChange={handleInput}
        type="text"
        value={amount}
        className="inp"
        name="amount"
        placeholder="Enter Amount"
      />
      <p style={{ color: "#5D5D5D" }}>Transaction type</p>
      <div className="radio">
        <input
          onChange={handleInput}
          className="rad"
          type="radio"
          value="income"
          checked={type === "income"}
          name="transaction"
          id="income"
        />
        <label className="lab" htmlFor="income">
          Income
        </label>
        <input
          onChange={handleInput}
          className="rad"
          type="radio"
          value="expense"
          name="transaction"
          checked={type === "expense"}
          id="expense"
        />
        <label className="lab" htmlFor="expense">
          Expense
        </label>
      </div>

      <button
        className="btn"
        onClick={handleTransaction}
        disabled={
          !name.trim() ||
          !amount.trim() ||
          !type ||
          !Number.isFinite(Number(amount)) ||
          Number(amount) <= 0
        }
      >
        + Add Transaction
      </button>
    </div>
  );
}
