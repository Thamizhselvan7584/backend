import { Link, Route, Routes } from "react-router-dom";
import Product from "../componet/Product";
import ProductList from "../componet/ProductList";
import { useContext } from "react";
import CartContext from "../context/CartContext";


const Approuter = () => {
  const {cart} = useContext(CartContext)
  return (
    <>

      <nav className="flex gap-5 p-5 bg-gray-200  justify-between" >

        <Link to="/" className="text-2xl ">Home</Link>
        <Link to="/cart" className="bg-red-400 rounded-2xl p-2 fixed top-5 right-5 z-50 "  > Go To Cart ({cart.length})</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/cart" element={<ProductList />} />
      </Routes>
    </>
  );
};

export default Approuter;