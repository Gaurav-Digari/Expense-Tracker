import { useState } from "react";
import Display from "./Display";
import Header from "./Header";
import Transaction from "./Transaction";
import Footer from "./Footer";

export default function App()
{
  const [transactions, setTransactions] = useState([]);
  return(
  <div className="main">
  <Header transactions={transactions}/>
  <hr/>
  <Transaction setTransactions={setTransactions}/>
  <hr/>
  <Display transactions={transactions} setTransactions={setTransactions} />
  <hr/>
  <Footer/>
  </div>
  )
}
