export default function Display({ transactions }) {
  return (
    <div>
      <h2>Transaction History</h2>

      {transactions.map((item, index) => (
        <div key={index} className="transactions-type">
          
          <div className="transactions-details">
           <h3>{item.name}</h3>
          <p>{item.type === "income" ? "+" : "-"}₹{item.amount}</p>
          </div>
           <p className="ntype">{item.type}</p>
        </div>
      ))}
    </div>
  );
}
