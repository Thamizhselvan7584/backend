import { createContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const handleclike = (product) => {
        setCart((p) => [...p, product]);
        
    };

    return (
        <CartContext.Provider value={{ cart, handleclike }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;