import wallet from "./assets/wallet.png";
export default function Header({transactions})
{


    const income=transactions
    .filter(item=>item.type==='income')
    .reduce((total, item) => total + item.amount, 0);

    const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

    const balance = income - expense;

  return(
    <div className="head">
        <div>
        <img className="img" src={wallet} alt="Wallet png"/>
        <h1 className="heading">Expense Tracker</h1>
        </div>

        <div className="balance">
            <p className="txt1">Total Balance</p>
            <p className="txt2">₹{balance.toLocaleString("en-IN")}</p>
        </div>

        <div className="total">
            <div className="income">
                <p style={{color:'rgb(49, 184, 100)',fontSize: '20px'}}>Total Income</p>
                <p style={{color:'rgb(30, 162, 79)',fontWeight: '501',fontSize: '25px'}}>₹{income.toLocaleString("en-IN")}</p>
            </div>

            <div className="expenses">
                <p style={{color:'rgba(190, 30, 30, 0.85)',fontSize: '20px'}}>Total Expense</p>
                <p style={{color:'rgb(246, 39, 39)',fontWeight: '501',fontSize: '25px'}} >₹{expense.toLocaleString("en-IN")}</p>
            </div>
        </div>
    </div>
    
   
  )
}