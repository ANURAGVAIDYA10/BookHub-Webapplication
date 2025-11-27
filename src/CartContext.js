import { createContext, useState } from "react";

// Create a Context for the Cart
export const CartContext = createContext();

// Create the CartContextProvider component
export function CartContextProvider(props) {
  // Define the state for the cart
  const [cart, setCart] = useState([]);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {props.children} {/* Render the children passed to this provider */}
    </CartContext.Provider>
  );
}
