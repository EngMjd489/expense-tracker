import React , { createContext , useState , useContext, Children } from "react";
import { IAuth } from "./libs/request";
import useLocalStorage from "./hooks/useLocalStorage";
import { Transaction } from "./libs/request";

type Props = {
    children :React.ReactNode
}

type AppContextType = {
    auth? : IAuth;
    transactions: Transaction[];
    authenticate: (auth? : IAuth) => void;
    addTransaction: (transaction: Transaction) => void,
     removeTransaction: (id: string) => void,
} |  null ;

const AppContext = createContext<AppContextType | undefined >({
    auth: undefined,
    transactions: [],
    authenticate : () => {},
    addTransaction: () => {},
    removeTransaction: () => {},
});

export const AppProvider = ({children}: Props) => {
    const {auth , setAuth, handleSaveStorage} = useLocalStorage();
    const [transactions , setTransactions] = useState<Transaction[]>([])
    if (auth){
    return(
    <AppContext.Provider value={{
            auth ,
            transactions ,
            authenticate: (auth? :IAuth) => {
                setAuth(auth)
            },
            addTransaction : (transaction : Transaction) => {
                setTransactions([...transactions , transaction]);
            },
            removeTransaction : (id: string) => {
              setTransactions((transactions) =>
                transactions.filter((t) => t._id !== id)
            );  
            },
        }}
        >
        {children}
    </AppContext.Provider>
    );
};
};

export const useAppContext =() => useContext(AppContext);
