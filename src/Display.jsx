export default function Display({ transactions }) {
    return (
        <div>
            <h2>Transaction History</h2>

            {transactions.map((item, index) => (
                <div key={index}>
                    <h3>{item.name}</h3>
                    <p>{item.type}</p>
                    <p>₹{item.amount}</p>
                </div>
            ))}
        </div>
    );
}