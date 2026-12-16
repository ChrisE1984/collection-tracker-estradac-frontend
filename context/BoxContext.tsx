"use client";

import type { Comics } from "@/lib/types";
import { createContext, useContext, useState } from "react";

interface BoxValue {
    items: Comics[];
    addItem: (item: Comics) => void;
}

//the (default): what a component reads if it is NOT inside a provider
const BoxContext = createContext<BoxValue | undefined>(undefined);

interface BoxProviderProps{
    children: React.ReactNode;
}
export const BoxProvider = ({children}: BoxProviderProps) =>{
    const [items,setItems] = useState<Comics[]>([]);
    const addItem = (item: Comics) =>{
        setItems([...items, item]);
    }
    return(
        <BoxContext.Provider value={{items, addItem}}>
            {children}
        </BoxContext.Provider>
    )
}

export const useBox = () =>{
    const value = useContext(BoxContext);
    if(value === undefined){
        throw new Error("useBox has to be called inside a BoxProvider")
    }
    return value;
}