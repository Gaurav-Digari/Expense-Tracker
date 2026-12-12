import { Trash2 } from "lucide-react";
export default function Display({ transactions, setTransactions }) {
  const handleDelete = (index) => {
    setTransactions((prev) => prev.filter((item, i) => i !== index));
  };
  return (
    <div>
      <h2 style={{marginLeft:'15px'}}>Transaction History</h2>

      {transactions.map((item, index) => (
        <div key={index} className="transactions-type">
          <div className="transactions-details">
            <h3>{item.name}</h3>
            <p>
              {item.type === "income" ? "+" : "-"}
              ₹{item.amount.toLocaleString("en-IN")}
            </p>
            <button className="delete-btn" onClick={() => handleDelete(index)}><Trash2 size={22} color="red" /></button>
          </div>
          <p className="ntype">{item.type}</p>
        </div>
      ))}
    </div>
  );
}
