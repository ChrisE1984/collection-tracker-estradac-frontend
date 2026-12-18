"use client";

import type { Comics } from "@/lib/types";
import { createContext, useContext, useState } from "react";

interface ComicsValue {
    items: Comics[];
    addItem: (item: Comics) => void;
}

//the (default): what a component reads if it is NOT inside a provider
const ComicsContext = createContext<ComicsValue | undefined>(undefined);

interface ComicsProviderProps{
    children: React.ReactNode;
}
export const ComicsProvider = ({children}: ComicsProviderProps) =>{
    const [items,setItems] = useState<Comics[]>([]);
    const addItem = (item: Comics) =>{
        setItems([...items, item]);
    }
    return(
        <ComicsContext.Provider value={{items, addItem}}>
            {children}
        </ComicsContext.Provider>
    )
}

export const useComics = () =>{
    const value = useContext(ComicsContext);
    if(value === undefined){
        throw new Error("useComics has to be called inside a ComicsProvider")
    }
    return value;
}