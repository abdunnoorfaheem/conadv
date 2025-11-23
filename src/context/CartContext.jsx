import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);


  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };


  const removeOne = (id) => {
    const item = cart.find((x) => x.id === id);

    if (item.qty === 1) {
      setCart(cart.filter((x) => x.id !== id));
    } else {
      setCart(
        cart.map((x) =>
          x.id === id ? { ...x, qty: x.qty - 1 } : x
        )
      );
    }
  };


  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };


  const totalItems = cart.reduce((a, c) => a + c.qty, 0);


  const totalPrice = cart.reduce((a, c) => a + c.qty * c.price, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeOne,
        removeItem,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
