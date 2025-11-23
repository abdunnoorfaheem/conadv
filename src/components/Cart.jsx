import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, addToCart, removeOne, removeItem, totalItems, totalPrice } =
    useCart();

  return (
    <div className="bg-lime-50 py-12 px-5">
      <h2 className="text-xl">Cart ({totalItems})</h2>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map((item) => (
        <div key={item.id} className=" text-2xl py-5">
          <b>{item.name}</b> # {item.price.toFixed(2)}$
          <br />
          Qty: {item.qty}
          <br />

          <button  className="text-xl border px-5"  onClick={() => removeOne(item.id)}>-</button>
          <button className="text-xl border px-5"  onClick={() => addToCart(item)}>+</button>
          <button  className="text-xl border px-5" onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      <h3 className="text-2xl">Total Price: {totalPrice}$</h3>
    </div>
  );
};

export default Cart;
