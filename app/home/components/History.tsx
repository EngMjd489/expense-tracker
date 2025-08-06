import { useAppContext } from "@/app/AppContext";
import React from "react";
import HistoryItem from "./HistoryItem";
import classes from "./styles/income-expense.module.css";
import { Transaction } from "@/app/libs/request";

type Props = {
  transactions: Transaction[];
};

export default function History({ transactions }: Props) {
  return (
    <div className={classes["history-container"]}>
      {transactions?.map((transaction) => (
        <HistoryItem {...transaction} />
      ))}
    </div>
  );
}