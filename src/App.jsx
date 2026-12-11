import { useState } from "react";
import Display from "./Display";
import Header from "./Header";
import Transaction from "./Transaction";

export default function App()
{
  const [transactions, setTransactions] = useState([]);
  return(
  <div className="main">
  <Header/>
  <hr/>
  <Transaction setTransactions={setTransactions}/>
  <hr/>
  <Display transactions={transactions} />
  </div>
  )
}
