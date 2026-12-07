import { useContext, useEffect, useState } from "react";
import CartContext from "../context/CartContext";

const ProductList = () => {

  const [total, setTotal] = useState(0)
  const { cart } = useContext(CartContext);

  useEffect(() => {
    const result = cart.reduce((acc, crr) => acc + crr.price, 0)
    setTotal(result)
  }, [cart])


  return (
    <>
      <div className="flex justify-between ">
        <h1 className="text-2xl font-bold mb-5">
          My Cart ({cart.length})
        </h1>
        <h1 className="text-2xl font-bold ">
          Total: ${total.toFixed(1)}
        </h1>
      </div>
      <div className="p-5">
        {cart.map((e, i) => (
          <div key={i} className="border p-4 mb-3">
            <img src={e.thumbnail} className="w-24 h-24 object-contain" />
            <h2>{e.title}</h2>
            <p>{e.price}</p>
          </div>
        ))}

      </div>
    </>

  );
};

export default ProductList;