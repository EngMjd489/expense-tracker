
import React from 'react';
import { useAppContext } from '../AppContext';
import { Transaction } from "@/app/libs/request";
import IncomeExpense from "./components/IncomeExpense";
import AddTransaction from "./components/AddTransaction";
import History from './components/History';

type Props = {}

async function getTransactions(token?: string) {
  const response = await fetch("http://localhost:3000/api/transaction", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const transactions = await response.json();
  return transactions;
}

export default async function HomePage({} : Props) {
    const globalState = useAppContext();
    const auth = globalState?.auth;
    const transactions = await getTransactions();
    
    return (
        <div>
            <h1>Expense Tracker - { auth?.user?.username}</h1>
            <div>
                <h2> Your Balans 0$</h2>
                <h1>
                    {globalState?.transactions?.reduce((acc,t) => acc + t.amount,0) || 0 }
                </h1>
                <IncomeExpense/> 
            
            </div>
            <div>
                <div>
                    <h3>Transaction History</h3>
                  <History
              transactions ={ transactions}
            />
                </div>
                <div>
                    <h3>Add New Transaction</h3>
                    <AddTransaction/>
                </div>

                </div>
            </div>
        
    );
}