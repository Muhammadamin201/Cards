import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

let [card, setCard] = useState([]);

const addCard = (product) => {
    setCard((prev) => [...prev,product]);
};

const RemoveCard = (id) => {
    setCard((prev) => prev.filter((item) => item.id !== id))
}

    return(
        <ProductContext.Provider value={{addCard,card,RemoveCard}}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProvider = () => useContext(ProductContext);

