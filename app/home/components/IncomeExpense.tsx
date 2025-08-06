
import React from "react";
import { useAppContext } from "@/app/AppContext";
import classes from './styles/income-expense.module.css'

type Props = {}

export default function IncomeExpense({}: Props) {
     const globalState = useAppContext();
  const positiveIncome = globalState?.transactions
    ?.filter((t) => t.amount > 0)
    .reduce((a, b) => a + b.amount, 0);
  const negativExpense = globalState?.transactions
    ?.filter((t) => t.amount < 0)
    .reduce((a, b) => a + b.amount, 0);
    return (
        <div className={classes["income-expense__container"]}>
           <div className={classes["income-expense__child"]} >
                 <h4 className={classes["title"]}>Income</h4>
                <p className={classes["price_income"]}>${positiveIncome}</p>
            </div>
              <div className={classes["income-expense__child"]}>
                 <h4 className={classes["title"]}>Expense</h4>
                <p className={classes["price_expense"]}>${negativExpense}</p>
            </div>
        </div>
    )
}