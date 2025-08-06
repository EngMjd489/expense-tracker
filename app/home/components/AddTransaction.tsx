
import React ,{ useState} from "react";
import classes from './styles/income-expense.module.css'
import { useAppContext } from "@/app/AppContext";

type Props = {}

export default function AddTransaction ({}: Props) {
     const [name, setName] = React.useState<string>("");
  const [amount, setAmount] = React.useState<string>("");
  const [startDate, setStartDate] = React.useState<string>(
    new Date().toISOString().split("T")[0]
  );
   const globalState = useAppContext();

  const onSubmit = async() => {
        const token =globalState?.auth?.token
      const newTransactionResponse = await fetch('http://localhost:3000/api/v1/traansaction/', {
        method: "post",
        headers: {
            Authorization: `Bearer ${token}`,
        },
      });
  }

    return (
         <form className={classes["transaction-form"]}>
      <div>
        <label htmlFor="text" className={classes["form-label"]}>
         Name
        </label>
        <input
          value={name}
          onChange={(e) =>setName(e.target.value)}
          type="text"
          id="text"
           placeholder='Enter name ...'
          className={classes["form-input"]}
        />
      </div>
      <div>
        <label htmlFor="amount" className={classes["form-label"]}>
       Amount
        </label>
        <input
          value={amount}
          onChange={(e) =>setAmount(e.target.value)}
          type="text"
          id="amount"
          placeholder='Enter amount ...'
          className={classes["form-input"]}
        />
      </div>
      <div>
        <label htmlFor="amount" className={classes["form-label"]}>
          Start Date
        </label>
        <input
          value={startDate}
          onChange={(e) =>setStartDate(e.target.value)}
           placeholder='Enter start date ...'
          type="date"
          id="start-date"
          className={classes["form-input"]}
        />
      </div>

      <button>Add Transaction</button>
    </form>
  );
}
 